import random
from decimal import Decimal
from django.conf import settings
from django.utils import timezone
from rest_framework import viewsets, status, generics
from rest_framework.decorators import api_view, action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework_simplejwt.tokens import RefreshToken
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter

from .models import (
    User, SMSVerification, Category, Product, ProductImage,
    Cart, CartItem, Order, OrderItem, AIStylistChat
)
from .serializers import (
    UserSerializer, CategorySerializer, ProductListSerializer,
    ProductDetailSerializer, CartSerializer, CartItemSerializer,
    OrderSerializer, SendCodeSerializer, VerifyCodeSerializer,
    AIStylistMessageSerializer
)


# ─── Auth Views ───────────────────────────────────────────────
@api_view(['POST'])
def send_verification_code(request):
    serializer = SendCodeSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    phone = serializer.validated_data['phone']

    code = str(random.randint(100000, 999999))

    SMSVerification.objects.create(phone=phone, code=code)

    # TODO: Send SMS via your provider
    # Example for Kavenegar:
    # if settings.SMS_API_KEY:
    #     import requests
    #     requests.get(f"https://api.kavenegar.com/v1/{settings.SMS_API_KEY}/verify.json?receptor={phone}&token={code}&template=aura-luxe")

    return Response({
        'message': 'کد تایید ارسال شد',
        'debug_code': code if settings.DEBUG else None  # Only in debug mode
    })


@api_view(['POST'])
def verify_code(request):
    serializer = VerifyCodeSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    phone = serializer.validated_data['phone']
    code = serializer.validated_data['code']

    verification = SMSVerification.objects.filter(
        phone=phone, code=code, is_used=False
    ).first()

    if not verification:
        return Response({'error': 'کد نامعتبر است'}, status=status.HTTP_400_BAD_REQUEST)

    if (timezone.now() - verification.created_at).total_seconds() > 300:
        return Response({'error': 'کد منقضی شده'}, status=status.HTTP_400_BAD_REQUEST)

    verification.is_used = True
    verification.save()

    user, created = User.objects.get_or_create(phone=phone, defaults={
        'username': phone,
    })

    refresh = RefreshToken.for_user(user)

    return Response({
        'access': str(refresh.access_token),
        'refresh': str(refresh),
        'user': UserSerializer(user).data,
        'is_new': created,
    })


# ─── Category Views ───────────────────────────────────────────
class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Category.objects.filter(parent__isnull=True)
    serializer_class = CategorySerializer
    lookup_field = 'slug'


# ─── Product Views ────────────────────────────────────────────
class ProductViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Product.objects.filter(is_active=True)
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_fields = ['category__slug', 'is_featured', 'aesthetic_tags']
    search_fields = ['name', 'name_fa', 'description', 'description_fa']
    ordering_fields = ['price', 'created_at', 'name']
    lookup_field = 'slug'

    def get_serializer_class(self):
        if self.action == 'retrieve':
            return ProductDetailSerializer
        return ProductListSerializer

    @action(detail=False, methods=['get'])
    def featured(self, request):
        products = Product.objects.filter(is_active=True, is_featured=True)[:8]
        serializer = ProductListSerializer(products, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def recommendations(self, request):
        products = Product.objects.filter(is_active=True).order_by('?')[:6]
        serializer = ProductListSerializer(products, many=True)
        return Response(serializer.data)


# ─── Cart Views ───────────────────────────────────────────────
@api_view(['GET'])
def get_cart(request):
    cart = get_or_create_cart(request)
    serializer = CartSerializer(cart)
    return Response(serializer.data)


@api_view(['POST'])
def add_to_cart(request):
    product_id = request.data.get('product_id')
    variant_id = request.data.get('variant_id')
    quantity = int(request.data.get('quantity', 1))

    cart = get_or_create_cart(request)

    item, created = CartItem.objects.get_or_create(
        cart=cart,
        product_id=product_id,
        variant_id=variant_id,
    )

    if not created:
        item.quantity += quantity
    else:
        item.quantity = quantity
    item.save()

    return Response(CartSerializer(cart).data)


@api_view(['PUT'])
def update_cart_item(request, item_id):
    cart = get_or_create_cart(request)
    item = CartItem.objects.get(id=item_id, cart=cart)
    item.quantity = int(request.data.get('quantity', 1))
    if item.quantity <= 0:
        item.delete()
    else:
        item.save()
    return Response(CartSerializer(cart).data)


@api_view(['DELETE'])
def remove_from_cart(request, item_id):
    cart = get_or_create_cart(request)
    CartItem.objects.filter(id=item_id, cart=cart).delete()
    return Response(CartSerializer(cart).data)


def get_or_create_cart(request):
    if request.user.is_authenticated:
        cart, _ = Cart.objects.get_or_create(user=request.user)
    else:
        session_key = request.session.session_key
        if not session_key:
            request.session.create()
            session_key = request.session.session_key
        cart, _ = Cart.objects.get_or_create(session_key=session_key)
    return cart


# ─── Order Views ──────────────────────────────────────────────
class OrderViewSet(viewsets.ModelViewSet):
    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(user=self.request.user)

    def create(self, request, *args, **kwargs):
        cart = Cart.objects.filter(user=request.user).first()
        if not cart or not cart.items.exists():
            return Response({'error': 'سبد خرید خالی است'}, status=status.HTTP_400_BAD_REQUEST)

        order = Order.objects.create(
            user=request.user,
            total_price=cart.total_price,
            shipping_address=request.data.get('shipping_address', ''),
            phone=request.data.get('phone', request.user.phone or ''),
            notes=request.data.get('notes', ''),
        )

        for item in cart.items.all():
            OrderItem.objects.create(
                order=order,
                product=item.product,
                variant=item.variant,
                quantity=item.quantity,
                price=item.product.price,
            )

        cart.items.all().delete()

        return Response(OrderSerializer(order).data, status=status.HTTP_201_CREATED)


# ─── User Profile ─────────────────────────────────────────────
@api_view(['GET', 'PUT'])
def user_profile(request):
    if request.method == 'GET':
        return Response(UserSerializer(request.user).data)

    serializer = UserSerializer(request.user, data=request.data, partial=True)
    serializer.is_valid(raise_exception=True)
    serializer.save()
    return Response(serializer.data)


# ─── AI Stylist ───────────────────────────────────────────────
@api_view(['POST'])
def ai_stylist_chat(request):
    serializer = AIStylistMessageSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    message = serializer.validated_data['message']
    chat_id = serializer.validated_data.get('chat_id')

    # Get or create chat
    if chat_id:
        chat = AIStylistChat.objects.get(id=chat_id, user=request.user)
    else:
        chat = AIStylistChat.objects.create(user=request.user, messages=[])

    # Add user message
    chat.messages.append({
        'role': 'user',
        'content': message,
        'timestamp': timezone.now().isoformat()
    })

    # TODO: Call AI API (OpenAI / Anthropic)
    # For now, return a styled response
    ai_response = generate_stylist_response(message, chat.messages)

    chat.messages.append({
        'role': 'assistant',
        'content': ai_response,
        'timestamp': timezone.now().isoformat()
    })
    chat.save()

    # Get product recommendations
    recommended_products = Product.objects.filter(is_active=True).order_by('?')[:4]
    from .serializers import ProductListSerializer
    products_data = ProductListSerializer(recommended_products, many=True).data

    return Response({
        'chat_id': chat.id,
        'message': ai_response,
        'recommended_products': products_data,
    })


def generate_stylist_response(message, history):
    """Generate AI stylist response. Replace with actual AI API call."""
    # Placeholder responses
    keywords_responses = {
        'evening': 'برای شب‌های خاص، مجموعه آتلیه ما با پارچه‌های ابریشمی و برش‌های معماری، انتخابی بی‌نقص است.',
        'casual': 'سبک کژوال لوکس با ترکیب پشم مرینوس و اکسسوری‌های طلایی، ظاهری شیک و راحت ایجاد می‌کند.',
        'wedding': 'مجموعه عروسی ما با سنگ‌دوزی‌های دستی و پارچه‌های ایتالیایی، برای روز خاص شما طراحی شده.',
        'emerald': 'سبز زمردی رنگی باشکوه است. کیف هریتیج زمردی و نیم‌بوت پاشنه سینتیک ما را ببینید.',
        'minimal': 'سبک مینیمالیست با خطوط تمیز و رنگ‌های خنثی، همیشه شیک و جاودانه است.',
    }

    message_lower = message.lower()
    for keyword, response in keywords_responses.items():
        if keyword in message_lower:
            return response

    return 'با توجه به سلیقه شما، پیشنهادات ویژه‌ای برایتان آماده کرده‌ام. محصولات زیر را ببینید و نظرتان را بگویید.'
