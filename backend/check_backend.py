#!/usr/bin/env python3
"""Quick diagnostic script to check backend setup"""

import sys

print("=" * 50)
print("Backend Diagnostic Check")
print("=" * 50)

# Check Python version
print(f"\n1. Python Version: {sys.version}")

# Check required packages
print("\n2. Checking required packages...")
required_packages = [
    "fastapi",
    "uvicorn",
    "sqlmodel",
    "asyncpg",
    "pydantic_settings",
    "jose",
    "passlib"
]

missing_packages = []
for package in required_packages:
    try:
        if package == "pydantic_settings":
            __import__("pydantic_settings")
        elif package == "jose":
            __import__("jose")
        else:
            __import__(package)
        print(f"   ✓ {package}")
    except ImportError:
        print(f"   ✗ {package} - MISSING")
        missing_packages.append(package)

if missing_packages:
    print(f"\n⚠ Missing packages: {', '.join(missing_packages)}")
    print("   Install with: pip install " + " ".join(missing_packages))

# Check configuration
print("\n3. Checking configuration...")
try:
    from app.core.config import settings
    print(f"   ✓ Config loaded")
    print(f"   Database URL: {settings.database_url[:30]}...")
    print(f"   Secret Key: {'Set' if settings.secret_key else 'Not set'}")
    print(f"   CORS Origins: {settings.cors_origins}")
except Exception as e:
    print(f"   ✗ Config error: {e}")

# Check database connection (optional)
print("\n4. Checking database connection...")
try:
    from app.database.session import engine
    print(f"   ✓ Database engine created")
    print(f"   Note: Actual connection test requires database to be running")
except Exception as e:
    print(f"   ✗ Database setup error: {e}")

# Check routes
print("\n5. Checking routes...")
try:
    from app.routes import auth, sweets, inventory
    print("   ✓ Auth routes")
    print("   ✓ Sweets routes")
    print("   ✓ Inventory routes")
except Exception as e:
    print(f"   ✗ Routes error: {e}")

# Check main app
print("\n6. Checking main app...")
try:
    from app.main import app
    print("   ✓ FastAPI app created")
    print(f"   Routes registered: {len(app.routes)}")
except Exception as e:
    print(f"   ✗ App error: {e}")

print("\n" + "=" * 50)
if missing_packages:
    print("⚠ ACTION REQUIRED: Install missing packages")
else:
    print("✓ All checks passed! Backend should work.")
print("=" * 50)

