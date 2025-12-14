# Testing Guide - Sweet Shop Management System

This guide will help you verify that all features are working correctly.

## Prerequisites Checklist

Before testing, ensure you have:
- [ ] Python 3.9+ installed
- [ ] Node.js 16+ and npm installed
- [ ] PostgreSQL database server running
- [ ] Database created (named `sweetshop`)

## Step 1: Backend Setup

### 1.1 Install Python Dependencies

```bash
cd backend

# Activate virtual environment (if not already activated)
# Windows:
env\Scripts\activate
# macOS/Linux:
source env/bin/activate

# Install required packages
pip install fastapi uvicorn sqlmodel asyncpg pydantic-settings python-jose[cryptography] passlib[bcrypt]
```

**Expected output**: All packages install successfully without errors.

### 1.2 Create Environment File

Create a `.env` file in the `backend` directory:

```env
DATABASE_URL=postgresql+asyncpg://postgres:your_password@localhost:5432/sweetshop
SECRET_KEY=your-secret-key-change-in-production-12345
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_HOURS=1
CORS_ORIGINS=["http://localhost:5173","http://127.0.0.1:5173"]
API_V1_PREFIX=/api
```

**Replace `your_password` with your actual PostgreSQL password.**

### 1.3 Create Database

Connect to PostgreSQL and create the database:

```sql
CREATE DATABASE sweetshop;
```

**Verification**: 
```sql
\l
```
Should show `sweetshop` in the list.

### 1.4 Start Backend Server

```bash
# Make sure you're in the backend directory with venv activated
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

**Expected output**: 
```
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
INFO:     Started reloader process
INFO:     Started server process
INFO:     Waiting for application startup.
INFO:     Application startup complete.
```

**Check**: Open browser to `http://localhost:8000/docs` - You should see FastAPI Swagger UI.

## Step 2: Frontend Setup

### 2.1 Install Node Dependencies

Open a **new terminal** (keep backend running):

```bash
cd frontend
npm install
```

**Expected output**: All packages install successfully.

### 2.2 (Optional) Create Frontend Environment File

Create a `.env` file in the `frontend` directory (optional, has defaults):

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

### 2.3 Start Frontend Server

```bash
npm run dev
```

**Expected output**:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

**Check**: Open browser to `http://localhost:5173` - You should see the login page.

## Step 3: Manual Testing Checklist

### 3.1 Authentication Testing

#### Test Registration
1. Go to `http://localhost:5173`
2. Click "Register" or navigate to `/register`
3. Enter:
   - Email: `test@example.com`
   - Password: `test123`
4. Click "Register"
5. **Expected**: Redirects to login page, no errors

#### Test Login
1. On login page, enter:
   - Email: `test@example.com`
   - Password: `test123`
2. Click "Login"
3. **Expected**: Redirects to dashboard, no errors

#### Test Invalid Credentials
1. Try logging in with wrong password
2. **Expected**: Error message "Invalid email or password"

### 3.2 Basic User Features

#### Test Viewing Sweets
1. After login, navigate to sweets page (click "View Sweets" or go to `/sweets`)
2. **Expected**: 
   - Page loads without errors
   - If no sweets exist, shows "No sweets found"
   - If sweets exist, displays them in a grid

#### Test Purchase (if sweets exist)
1. Click "Buy" button on a sweet with quantity > 0
2. **Expected**: 
   - Button is enabled
   - Quantity decreases by 1
   - Button becomes disabled if quantity reaches 0

#### Test Purchase on Out of Stock
1. Try to purchase a sweet with quantity = 0
2. **Expected**: Button is disabled (grayed out)

### 3.3 Search & Filter Testing

#### Test Name Search
1. In the search section, enter a sweet name (or partial name)
2. **Expected**: List filters to show matching sweets

#### Test Category Filter
1. Enter a category name in the category filter
2. **Expected**: List filters to show sweets in that category

#### Test Price Range
1. Enter a minimum price (e.g., `5.00`)
2. Enter a maximum price (e.g., `20.00`)
3. **Expected**: List shows only sweets within that price range

#### Test Clear Filters
1. Click "Clear Filters" button
2. **Expected**: All filters reset, full list displayed

### 3.4 Admin Features Testing

**First, create an admin user:**

#### Create Admin User via Database
1. Connect to PostgreSQL:
   ```sql
   \c sweetshop
   ```
2. Update user to admin:
   ```sql
   UPDATE users SET is_admin = true WHERE email = 'test@example.com';
   ```
3. Logout and login again to refresh user data

#### Test Admin Panel Visibility
1. After logging in as admin, go to sweets page
2. **Expected**: 
   - "Add New Sweet" button is visible
   - Each sweet card shows "Edit", "Delete", and "Restock" buttons

#### Test Add New Sweet
1. Click "Add New Sweet"
2. Fill in the form:
   - Name: `Chocolate Bar`
   - Category: `Chocolate`
   - Price: `5.99`
   - Quantity: `10`
3. Click "Create"
4. **Expected**: 
   - Form closes
   - New sweet appears in the list
   - Success (no errors)

#### Test Edit Sweet
1. Click "Edit" on any sweet
2. Modify the form fields (e.g., change price to `6.99`)
3. Click "Update"
4. **Expected**: 
   - Form closes
   - Sweet details updated in the list
   - Changes persist after page refresh

#### Test Delete Sweet
1. Click "Delete" on a sweet
2. Confirm deletion in the popup
3. **Expected**: 
   - Sweet is removed from the list
   - Sweet no longer appears after refresh

#### Test Restock
1. Click "Restock" on a sweet
2. Enter quantity to add (e.g., `5`)
3. Click "Add"
4. **Expected**: 
   - Quantity increases by the entered amount
   - Restock form closes

#### Test Admin-Only Protection
1. Logout
2. Create a new regular user (not admin)
3. Try to access admin features
4. **Expected**: 
   - Admin buttons are NOT visible
   - If trying to access admin endpoints directly, get 403 Forbidden

## Step 4: API Testing (Using Swagger UI)

### 4.1 Access Swagger UI
1. Go to `http://localhost:8000/docs`
2. **Expected**: See all API endpoints listed

### 4.2 Test Authentication Endpoints

#### Register Endpoint
1. Find `POST /api/auth/register`
2. Click "Try it out"
3. Enter:
   ```json
   {
     "email": "api_test@example.com",
     "password": "test123"
   }
   ```
4. Click "Execute"
5. **Expected**: 
   - Status: `200`
   - Response: `{"message": "Registered"}`

#### Login Endpoint
1. Find `POST /api/auth/login`
2. Click "Try it out"
3. Enter:
   ```json
   {
     "email": "api_test@example.com",
     "password": "test123"
   }
   ```
4. Click "Execute"
5. **Expected**: 
   - Status: `200`
   - Response includes `access_token` and `user` object with `is_admin`

6. **Copy the `access_token`** - you'll need it for protected endpoints

### 4.3 Test Protected Endpoints

#### Authorize in Swagger
1. Click the "Authorize" button (top right)
2. Enter: `Bearer YOUR_ACCESS_TOKEN` (replace with actual token)
3. Click "Authorize"
4. Click "Close"

#### Get All Sweets
1. Find `GET /api/sweets`
2. Click "Try it out" → "Execute"
3. **Expected**: 
   - Status: `200`
   - Returns array of sweets (may be empty)

#### Create Sweet (Admin Only)
1. Find `POST /api/sweets`
2. Click "Try it out"
3. Enter:
   ```json
   {
     "name": "Test Sweet",
     "category": "Test",
     "price": 10.99,
     "quantity": 5
   }
   ```
4. Click "Execute"
5. **Expected**: 
   - If admin: Status `200`, returns created sweet
   - If not admin: Status `403 Forbidden`

#### Search Sweets
1. Find `GET /api/sweets/search`
2. Click "Try it out"
3. Try different parameters:
   - `name`: `Test`
   - `category`: `Test`
   - `min_price`: `5`
   - `max_price`: `15`
4. Click "Execute"
5. **Expected**: Returns filtered results

#### Update Sweet (Admin Only)
1. Find `PUT /api/sweets/{id}`
2. Enter a sweet ID
3. Enter update data:
   ```json
   {
     "price": 12.99
   }
   ```
4. Click "Execute"
5. **Expected**: 
   - If admin: Status `200`, returns updated sweet
   - If not admin: Status `403 Forbidden`

#### Delete Sweet (Admin Only)
1. Find `DELETE /api/sweets/{id}`
2. Enter a sweet ID
3. Click "Execute"
4. **Expected**: 
   - If admin: Status `200`, returns success message
   - If not admin: Status `403 Forbidden`

#### Purchase Sweet
1. Find `POST /api/sweets/{id}/purchase`
2. Enter a sweet ID
3. Click "Execute"
4. **Expected**: 
   - Status `200`
   - Returns message and remaining quantity
   - Quantity decreases by 1

#### Restock Sweet (Admin Only)
1. Find `POST /api/sweets/{id}/restock`
2. Enter a sweet ID
3. Enter:
   ```json
   {
     "quantity": 10
   }
   ```
4. Click "Execute"
5. **Expected**: 
   - If admin: Status `200`, returns new quantity
   - If not admin: Status `403 Forbidden`

## Step 5: Configuration Testing

### 5.1 Verify No Hardcoded Values

#### Check Database URL
1. Open `backend/app/database/session.py`
2. **Verify**: Uses `settings.database_url` (not hardcoded string)

#### Check Secret Key
1. Open `backend/app/core/security.py`
2. **Verify**: Uses `settings.secret_key` (not hardcoded string)

#### Check CORS Origins
1. Open `backend/app/main.py`
2. **Verify**: Uses `settings.cors_origins` (not hardcoded list)

### 5.2 Test Environment Variable Override
1. Change a value in `.env` file (e.g., `ACCESS_TOKEN_EXPIRE_HOURS=2`)
2. Restart backend server
3. **Expected**: New value is used (token expires in 2 hours instead of 1)

## Step 6: Error Handling Testing

### 6.1 Test Invalid Token
1. In Swagger UI, use an invalid token: `Bearer invalid_token`
2. Try to access any protected endpoint
3. **Expected**: Status `401 Unauthorized`

### 6.2 Test Missing Token
1. In Swagger UI, remove authorization
2. Try to access protected endpoint
3. **Expected**: Status `401 Unauthorized`

### 6.3 Test Invalid Sweet ID
1. Try to update/delete sweet with ID `99999` (non-existent)
2. **Expected**: Status `404 Not Found`

### 6.4 Test Purchase Out of Stock
1. Set a sweet's quantity to 0 (via admin or database)
2. Try to purchase it
3. **Expected**: Status `400 Bad Request` with "Out of stock" message

## Step 7: Browser Console Testing

### 7.1 Check for JavaScript Errors
1. Open browser DevTools (F12)
2. Go to Console tab
3. Navigate through the app
4. **Expected**: No red error messages

### 7.2 Check Network Requests
1. Open DevTools → Network tab
2. Perform actions (login, load sweets, purchase, etc.)
3. **Expected**: 
   - All requests return `200` or appropriate status codes
   - No failed requests (red entries)

## Step 8: Database Verification

### 8.1 Check Tables Created
```sql
\c sweetshop
\dt
```
**Expected**: See `user` and `sweet` tables

### 8.2 Check Data Persistence
1. Create a sweet via frontend
2. Check database:
   ```sql
   SELECT * FROM sweet;
   ```
3. **Expected**: Sweet appears in database
4. Refresh frontend page
5. **Expected**: Sweet still appears (data persisted)

## Common Issues & Solutions

### Issue: "ModuleNotFoundError: No module named 'pydantic_settings'"
**Solution**: 
```bash
pip install pydantic-settings
```

### Issue: "Connection refused" to database
**Solution**: 
- Check PostgreSQL is running
- Verify DATABASE_URL in `.env` is correct
- Check database exists: `\l` in psql

### Issue: CORS errors in browser console
**Solution**: 
- Verify frontend URL matches `CORS_ORIGINS` in `.env`
- Restart backend after changing `.env`

### Issue: "401 Unauthorized" on all requests
**Solution**: 
- Check token is being sent in headers
- Verify token hasn't expired
- Try logging in again to get new token

### Issue: Admin features not showing
**Solution**: 
- Verify user has `is_admin = true` in database
- Logout and login again to refresh user data
- Check browser console for errors

## Quick Test Script

Run this quick checklist:

- [ ] Backend starts without errors
- [ ] Frontend starts without errors
- [ ] Can register new user
- [ ] Can login
- [ ] Can view sweets page
- [ ] Can search/filter sweets
- [ ] Can purchase sweet (if available)
- [ ] Admin user can see admin buttons
- [ ] Admin can add new sweet
- [ ] Admin can edit sweet
- [ ] Admin can delete sweet
- [ ] Admin can restock sweet
- [ ] Regular user cannot access admin features
- [ ] All API endpoints work in Swagger UI
- [ ] No hardcoded values in code
- [ ] No console errors in browser

## Success Criteria

✅ **All tests pass** = Your application is working correctly!

If any test fails, check the error message and refer to the "Common Issues & Solutions" section above.

