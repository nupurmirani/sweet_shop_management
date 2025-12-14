# Quick Start - Troubleshooting Guide

If nothing is showing, follow these steps:

## Step 1: Check Backend

### Run Diagnostic
```bash
cd backend
python check_backend.py
```

### Common Issues:

#### Issue: Missing packages
**Solution:**
```bash
cd backend
env\Scripts\activate  # Windows
# or: source env/bin/activate  # Mac/Linux

pip install -r requirements.txt
```

#### Issue: Database connection error
**Solution:**
1. Make sure PostgreSQL is running
2. Create `.env` file in `backend` folder:
```env
DATABASE_URL=postgresql+asyncpg://postgres:YOUR_PASSWORD@localhost:5432/sweetshop
SECRET_KEY=your-secret-key-here
```

3. Create the database:
```sql
CREATE DATABASE sweetshop;
```

#### Issue: Import errors
**Solution:**
```bash
cd backend
pip install pydantic-settings
```

### Start Backend:
```bash
cd backend
env\Scripts\activate
uvicorn app.main:app --reload --port 8000
```

**Expected output:**
```
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:     Application startup complete.
```

**Test:** Open browser to `http://localhost:8000/docs` - Should show API docs

---

## Step 2: Check Frontend

### Run Diagnostic
```bash
cd frontend
node check_frontend.js
```

### Common Issues:

#### Issue: node_modules missing
**Solution:**
```bash
cd frontend
npm install
```

#### Issue: Vite config missing
**Solution:** Create `frontend/vite.config.js`:
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

### Start Frontend:
```bash
cd frontend
npm run dev
```

**Expected output:**
```
  VITE v5.x.x  ready in xxx ms
  ➜  Local:   http://localhost:5173/
```

**Test:** Open browser to `http://localhost:5173` - Should show login page

---

## Step 3: If Still Nothing Shows

### Backend Troubleshooting:

1. **Check if port 8000 is in use:**
   ```bash
   # Windows
   netstat -ano | findstr :8000
   
   # Mac/Linux
   lsof -i :8000
   ```

2. **Try different port:**
   ```bash
   uvicorn app.main:app --reload --port 8001
   ```

3. **Check for errors in terminal:**
   - Look for red error messages
   - Check if database connection fails
   - Verify all imports work

### Frontend Troubleshooting:

1. **Check browser console (F12):**
   - Look for red errors
   - Check Network tab for failed requests

2. **Clear browser cache:**
   - Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

3. **Check if port 5173 is in use:**
   ```bash
   # Windows
   netstat -ano | findstr :5173
   ```

4. **Try different port:**
   - Vite will automatically use next available port

---

## Step 4: Verify Everything Works

### Test Backend:
1. Open `http://localhost:8000/docs`
2. Should see Swagger UI with all endpoints
3. Try `GET /api/sweets` (will need auth, but should see endpoint)

### Test Frontend:
1. Open `http://localhost:5173`
2. Should see login page with "Sweet Shop" title
3. Try registering a new user

---

## Common Error Messages & Solutions

### "ModuleNotFoundError: No module named 'pydantic_settings'"
```bash
pip install pydantic-settings
```

### "Connection refused" or database errors
- Check PostgreSQL is running
- Verify DATABASE_URL in `.env` is correct
- Make sure database `sweetshop` exists

### "Cannot find module" (Frontend)
```bash
cd frontend
rm -rf node_modules
npm install
```

### "Port already in use"
- Kill the process using the port, or
- Use a different port

### Blank page / Nothing showing
1. Check browser console (F12) for errors
2. Check Network tab - are requests failing?
3. Verify backend is running and accessible
4. Check CORS settings match frontend URL

---

## Still Having Issues?

1. **Share the error message** from terminal/browser console
2. **Check both terminals** - backend and frontend should be running
3. **Verify file structure** - all files should be in correct locations
4. **Check file permissions** - make sure you can read/write files

