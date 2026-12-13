"""
Seed data for Aura Luxe - Run with: python manage.py shell < seed_data.py
"""
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'aura_luxe.settings')
django.setup()

from api.models import Category, Product

# ─── Categories ───────────────────────────────────────────────
categories_data = [
    {'name': 'Outerwear', 'name_fa': 'لباس‌های بیرونی', 'slug': 'outerwear'},
    {'name': 'Dresses', 'name_fa': 'پیراهن', 'slug': 'dresses'},
    {'name': 'Accessories', 'name_fa': 'اکسسوری', 'slug': 'accessories'},
    {'name': 'Footwear', 'name_fa': 'کفش', 'slug': 'footwear'},
    {'name': 'Tops', 'name_fa': 'بالاتنه', 'slug': 'tops'},
]

categories = {}
for data in categories_data:
    cat, _ = Category.objects.get_or_create(slug=data['slug'], defaults=data)
    categories[data['slug']] = cat

# ─── Products ─────────────────────────────────────────────────
products_data = [
    {
        'category': 'dresses',
        'name': 'The Sculpted Column Gown',
        'name_fa': 'لباس شب ستونی مجسمه‌وار',
        'description': 'A structural obsidian black evening gown featuring dramatic architectural pleats and a high neck.',
        'description_fa': 'لباس شب مشکی با طراحی معماری و چین‌های دراماتیک',
        'price': 4200,
        'aesthetic_tags': 'avant-garde,architectural',
        'is_featured': True,
    },
    {
        'category': 'outerwear',
        'name': 'Stockholm Wool Overcoat',
        'name_fa': 'پالتو پشمی استکهلم',
        'description': 'A sharp, minimalist camel-colored wool overcoat with oversized lapels and hidden button placket.',
        'description_fa': 'پالتو پشمی شتری با یقه‌های بزرگ و طراحی مینیمالیست',
        'price': 2850,
        'aesthetic_tags': 'minimalist,heritage',
        'is_featured': True,
    },
    {
        'category': 'accessories',
        'name': 'Emerald Heritage Tote',
        'name_fa': 'کیف هریتیج زمردی',
        'description': 'A luxury leather handbag in deep emerald green with polished gold hardware.',
        'description_fa': 'کیف دستی چرمی سبز زمردی با سخت‌افزار طلایی',
        'price': 1950,
        'aesthetic_tags': 'heritage,minimalist',
        'is_featured': True,
    },
    {
        'category': 'tops',
        'name': 'Volume Silk Blouse',
        'name_fa': 'بلوز ابریشمی حجیم',
        'description': 'An architectural white silk blouse with voluminous bishop sleeves and structured collar.',
        'description_fa': 'بلوز ابریشمی سفید با آستین‌های حجیم و یقه ساختاری',
        'price': 850,
        'aesthetic_tags': 'architectural,minimalist',
        'is_featured': True,
    },
    {
        'category': 'footwear',
        'name': 'Kinetic Heel Ankle Boot',
        'name_fa': 'نیم‌بوت با پاشنه سینتیک',
        'description': 'Minimalist black leather boots with a unique sculptural heel made of polished silver.',
        'description_fa': 'بوت چرمی مشکی مینیمالیست با پاشنه مجسمه‌وار نقره‌ای',
        'price': 1200,
        'aesthetic_tags': 'avant-garde,architectural',
        'is_featured': True,
    },
    {
        'category': 'dresses',
        'name': 'Midnight Velvet Blazer',
        'name_fa': 'بلوزر مخملی نیمه‌شب',
        'description': 'A deep navy velvet blazer with sharp lapels, expertly tailored.',
        'description_fa': 'بلوزر مخملی سرمه‌ای با یقه‌های تیز و دوخت حرفه‌ای',
        'price': 15600,
        'aesthetic_tags': 'heritage,avant-garde',
        'is_featured': True,
    },
    {
        'category': 'accessories',
        'name': 'Gold Sculptural Earrings',
        'name_fa': 'گوشواره مجسمه‌وار طلایی',
        'description': 'Minimalist gold earrings on a dark stone pedestal.',
        'description_fa': 'گوشواره طلایی مینیمالیست',
        'price': 4200,
        'aesthetic_tags': 'minimalist,heritage',
    },
    {
        'category': 'accessories',
        'name': 'Crystal Prism Clutch',
        'name_fa': 'کلچ کریستالی',
        'description': 'A crystal clutch that refracts light creating rainbow flares.',
        'description_fa': 'کلچ کریستالی با انعکاس نور رنگین‌کمانی',
        'price': 11200,
        'aesthetic_tags': 'avant-garde',
    },
    {
        'category': 'footwear',
        'name': 'Noir Artisan Loafers',
        'name_fa': 'لوفر صنعتگر نوآر',
        'description': 'Polished black leather loafers with a sleek, seamless construction.',
        'description_fa': 'لوفر چرمی مشکی براق با ساختار یکپارچه',
        'price': 8900,
        'aesthetic_tags': 'minimalist,heritage',
    },
]

for data in products_data:
    category = categories.pop(data.pop('category'))
    Product.objects.get_or_create(
        slug=data['slug'] if 'slug' in data else None,
        name=data['name'],
        defaults={**data, 'category': category, 'stock': 10}
    )

print("✓ Seed data created successfully!")
print(f"  Categories: {Category.objects.count()}")
print(f"  Products: {Product.objects.count()}")
