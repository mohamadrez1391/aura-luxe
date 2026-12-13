# Aura Luxe - آئورا لوکس

فروشگاه آنلاین لوکس با هوش مصنوعی

## تکنولوژی‌ها

**بک‌اند:**
- Django 4.2 + Django REST Framework
- SQLite (قابل تغییر به PostgreSQL)
- JWT Authentication
- SMS Verification (Kavenegar/Ghasedak - خالی)

**فرانت‌اند:**
- React 18 + Vite
- Tailwind CSS
- Framer Motion (انیمیشن)
- Zustand (State Management)
- React Router

## راه‌اندازی

### روش خودکار (ویندوز):
```bash
# ۱. اجرای اسکریپت تنظیم
setup.bat

# ۲. اجرای پروژه
run.bat
```

### روش دستی:

**بک‌اند:**
```bash
cd backend
python -m venv venv
venv\Scripts\activate  # ویندوز
pip install -r requirements.txt
python manage.py makemigrations api
python manage.py migrate
python manage.py shell < seed_data.py
python manage.py runserver
```

**فرانت‌اند:**
```bash
cd frontend
npm install
npm run dev
```

## دسترسی‌ها

- **سایت اصلی:** http://localhost:5173
- **پنل ادمین:** http://localhost:8000/admin
- **نام کاربری:** admin
- **رمز عبور:** admin123

## API Keys (خالی)

فایل `.env.example` را به `.env` تغییر دهید و مقادیر زیر را پر کنید:

- `SMS_API_KEY` - کلید API پیامک (Kavenegar/Ghasedak)
- `SMS_SENDER` - شماره فرستنده
- `AI_API_KEY` - کلید API هوش مصنوعی (OpenAI/Anthropic)

## صفحات

- **صفحه اصلی** - نمایش محصولات ویژه و بنر AI
- **مجموعه‌ها** - لیست محصولات با فیلتر هوشمند
- **جزئیات محصول** - نمایش تصاویر و اطلاعات
- **استایلیست هوشمند** - چت با AI و پیشنهاد استایل
- **سبد خرید** - مدیریت سبد خرید
- **پنل کاربری** - کیف پول، سفارشات، تنظیمات
- **ورود** - احراز هویت با پیامک
