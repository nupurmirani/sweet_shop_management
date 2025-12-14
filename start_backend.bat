@echo off
echo Starting Backend Server...
cd backend
call env\Scripts\activate.bat
echo.
echo Backend starting on http://localhost:8000
echo API Documentation: http://localhost:8000/docs
echo.
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
pause

