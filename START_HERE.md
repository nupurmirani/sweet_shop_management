# 🚀 START HERE - Get Your App Running

## Quick Fix Steps

### 1️⃣ Backend Setup (Terminal 1)

```powershell
# Navigate to backend folder
cd "C:\New folder\Sweet_shop\backend"

# Activate virtual environment
.\env\Scripts\activate

# Install dependencies (if not done)
pip install -r requirements.txt

# Create .env file (if not exists)
# Create a file named .env in the backend folder with:
# DATABASE_URL=postgresql+asyncpg://postgres:YOUR_PASSWORD@localhost:5432/sweetshop
# SECRET_KEY=your-secret-key-here

# Start backend
uvicorn app.main:app --reload --port 8000
```

**✅ Success looks like:**
```
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:     Application startup complete.
```

**🔍 Test:** Open `http://localhost:8000/docs` in browser

---

### 2️⃣ Frontend Setup (Terminal 2 - NEW TERMINAL)

```powershell
# Navigate to frontend folder
cd "C:\New folder\Sweet_shop\frontend"

# Install dependencies (if not done)
npm install

# Start frontend
npm run dev
```

**✅ Success looks like:**
```
  VITE v5.x.x  ready in xxx ms
  ➜  Local:   http://localhost:5173/
```

**🔍 Test:** Open `http://localhost:5173` in browser

---

## Common Problems & Quick Fixes

### ❌ Backend: "ModuleNotFoundError"
**Fix:**
```powershell
cd "C:\New folder\Sweet_shop\backend"
.\env\Scripts\activate
pip install fastapi uvicorn sqlmodel asyncpg pydantic-settings python-jose[cryptography] passlib[bcrypt]
```

### ❌ Backend: "Connection refused" or database error
**Fix:**
1. Make sure PostgreSQL is running
2. Create database:
   ```sql
   CREATE DATABASE sweetshop;
   ```
3. Create `.env` file in `backend` folder:
   ```env
   DATABASE_URL=postgresql+asyncpg://postgres:YOUR_PASSWORD@localhost:5432/sweetshop
   SECRET_KEY=test-secret-key-12345
   ```

### ❌ Frontend: "Cannot find module" or blank page
**Fix:**
```powershell
cd "C:\New folder\Sweet_shop\frontend"
npm install
npm run dev
```

### ❌ Frontend: Port already in use
**Fix:** Vite will automatically use next available port (5174, 5175, etc.)

### ❌ Nothing shows in browser
**Check:**
1. Are both terminals running? (Backend AND Frontend)
2. Open browser console (F12) - any red errors?
3. Check Network tab - are requests failing?
4. Try hard refresh: Ctrl+Shift+R

---

## Step-by-Step Verification

### ✅ Backend Working?
- [ ] Terminal shows "Uvicorn running"
- [ ] `http://localhost:8000/docs` shows API documentation
- [ ] No red errors in terminal

### ✅ Frontend Working?
- [ ] Terminal shows "VITE ready"
- [ ] `http://localhost:5173` shows login page
- [ ] No red errors in browser console (F12)

### ✅ Both Working Together?
- [ ] Can register a new user
- [ ] Can login
- [ ] Can see sweets page (even if empty)

---

## Still Stuck?

1. **Check both terminals** - Backend AND Frontend must be running
2. **Check browser console** (F12) for errors
3. **Check terminal output** for error messages
4. **Verify database is running** (PostgreSQL)
5. **Share the exact error message** you see

---

## What You Should See

### Backend Terminal:
```
INFO:     Started server process
INFO:     Waiting for application startup.
INFO:     Application startup complete.
INFO:     Uvicorn running on http://0.0.0.0:8000
```

### Frontend Terminal:
```
  VITE v5.x.x  ready in xxx ms
  ➜  Local:   http://localhost:5173/
```

### Browser (http://localhost:5173):
- Login page with "Sweet Shop" title
- Email and password input fields
- "Login" and "Register" buttons

---

**Need more help? Check `QUICK_START.md` for detailed troubleshooting!**

