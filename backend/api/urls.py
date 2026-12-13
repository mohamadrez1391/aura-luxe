from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenRefreshView
from . import views

router = DefaultRouter()
router.register(r'categories', views.CategoryViewSet)
router.register(r'products', views.ProductViewSet)
router.register(r'orders', views.OrderViewSet, basename='order')

urlpatterns = [
    path('', include(router.urls)),

    # Auth
    path('auth/send-code/', views.send_verification_code, name='send-code'),
    path('auth/verify-code/', views.verify_code, name='verify-code'),
    path('auth/refresh/', TokenRefreshView.as_view(), name='token-refresh'),

    # User
    path('user/profile/', views.user_profile, name='user-profile'),

    # Cart
    path('cart/', views.get_cart, name='get-cart'),
    path('cart/add/', views.add_to_cart, name='add-to-cart'),
    path('cart/item/<int:item_id>/', views.update_cart_item, name='update-cart-item'),
    path('cart/item/<int:item_id>/delete/', views.remove_from_cart, name='remove-from-cart'),

    # AI Stylist
    path('ai-stylist/chat/', views.ai_stylist_chat, name='ai-stylist-chat'),
]
