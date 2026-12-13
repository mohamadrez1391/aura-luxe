@echo off
chcp 65001 >nul
echo.
echo  ╔══════════════════════════════════════╗
echo  ║       Aura Luxe - Setup Script       ║
echo  ╚══════════════════════════════════════╝
echo.

:: Backend Setup
echo [1/5] Creating Python virtual environment...
cd backend
python -m venv venv
if errorlevel 1 (
    echo ERROR: Could not create virtual environment
    pause
    exit /b 1
)

echo [2/5] Activating virtual environment and installing dependencies...
call venv\Scripts\activate
pip install -r requirements.txt
if errorlevel 1 (
    echo ERROR: Could not install dependencies
    pause
    exit /b 1
)

echo [3/5] Running Django migrations...
python manage.py makemigrations api
python manage.py migrate
if errorlevel 1 (
    echo ERROR: Could not run migrations
    pause
    exit /b 1
)

echo [4/5] Seeding database with sample products...
python manage.py shell < seed_data.py
if errorlevel 1 (
    echo WARNING: Could not seed data (database may already have data)
)

echo [5/5] Creating superuser (admin/admin123)...
echo from api.models import User; User.objects.filter(username='admin').exists() or User.objects.create_superuser('admin', 'admin@auraluxe.com', 'admin123', phone='09123456789') | python manage.py shell

cd ..

:: Frontend Setup
echo.
echo [6/6] Installing frontend dependencies...
cd frontend
call npm install
if errorlevel 1 (
    echo ERROR: Could not install frontend dependencies
    pause
    exit /b 1
)

cd ..

echo.
echo  ╔══════════════════════════════════════╗
echo  ║      Setup Complete!                 ║
echo  ║                                      ║
echo  ║  Run: run.bat                        ║
echo  ║                                      ║
echo  ║  Admin Panel: localhost:8000/admin   ║
echo  ║  Frontend:    localhost:5173         ║
echo  ║  Admin Login: admin / admin123       ║
echo  ╚══════════════════════════════════════╝
echo.
pause
