from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database.session import get_session
from app.models.user_model import User
from app.core.security import hash_password, verify_password, create_access_token

router = APIRouter()

@router.post("/register")
async def register(email: str, password: str, session: AsyncSession = Depends(get_session)):
    result = await session.exec(select(User).where(User.email == email))
    existing_user = result.first()

    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")

    user = User(
        email=email,
        password_hash=hash_password(password),
        is_admin=False
    )
    session.add(user)
    await session.commit()
    await session.refresh(user)

    return {"message": "User registered successfully"}

@router.post("/login")
async def login(email: str, password: str, session: AsyncSession = Depends(get_session)):
    result = await session.exec(select(User).where(User.email == email))
    user = result.first()

    if not user or not verify_password(password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_access_token(user.id)
    return {"access_token": token, "token_type": "bearer"}
