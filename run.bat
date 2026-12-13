@echo off
chcp 65001 >nul
echo.
echo  ╔══════════════════════════════════════╗
echo  ║       Aura Luxe - Starting...        ║
echo  ╚══════════════════════════════════════╝
echo.

:: Start Backend
echo Starting Django backend on port 8000...
start "Aura Luxe Backend" cmd /k "cd backend && venv\Scripts\activate && python manage.py runserver"

:: Wait a moment for backend to start
timeout /t 2 /nobreak >nul

:: Start Frontend
echo Starting React frontend on port 5173...
start "Aura Luxe Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo  ╔══════════════════════════════════════╗
echo  ║  Servers are starting...             ║
echo  ║                                      ║
echo  ║  Frontend:  http://localhost:5173    ║
echo  ║  Backend:   http://localhost:8000    ║
echo  ║  Admin:     http://localhost:8000/admin ║
echo  ╚══════════════════════════════════════╝
echo.
pause
