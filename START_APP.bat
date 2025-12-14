@echo off
echo ========================================
echo   Sweet Shop Management System
echo ========================================
echo.
echo Starting both servers...
echo.
echo Backend will run on: http://localhost:8000
echo Frontend will run on: http://localhost:5173
echo.
echo Opening two windows - one for backend, one for frontend
echo.
start "Backend Server" cmd /k "cd /d %~dp0backend && call env\Scripts\activate.bat && uvicorn app.main:app --reload --host 0.0.0.0 --port 8000"
timeout /t 3 /nobreak >nul
start "Frontend Server" cmd /k "cd /d %~dp0frontend && npm run dev"
echo.
echo ========================================
echo   Servers are starting...
echo ========================================
echo.
echo Wait a few seconds, then open:
echo   Frontend: http://localhost:5173
echo   Backend API Docs: http://localhost:8000/docs
echo.
pause

