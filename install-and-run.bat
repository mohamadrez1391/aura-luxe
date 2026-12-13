@echo off
chcp 65001 >nul
echo.
echo  ====================================
echo     Installing dependencies...
echo  ====================================
echo.

cd /d C:\Users\ASUS\Desktop\soheil\frontend
call npm install
if errorlevel 1 (
    echo ERROR: npm install failed
    pause
    exit /b 1
)

echo.
echo  ====================================
echo     Starting dev server...
echo  ====================================
echo.
echo     Frontend: http://localhost:5173
echo.
call npm run dev
pause
