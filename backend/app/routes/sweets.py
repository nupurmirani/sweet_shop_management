from fastapi import APIRouter, Depends, HTTPException, Query
from sqlmodel import select, or_
from sqlalchemy.ext.asyncio import AsyncSession
from pydantic import BaseModel
from typing import Optional
from app.database.session import get_session
from app.models.sweet_model import Sweet
from app.dependencies import get_current_user, get_admin_user
from app.models.user_model import User

router = APIRouter()

class SweetCreate(BaseModel):
    name: str
    category: str
    price: float
    quantity: int

class SweetUpdate(BaseModel):
    name: Optional[str] = None
    category: Optional[str] = None
    price: Optional[float] = None
    quantity: Optional[int] = None

@router.get("/")
async def list_sweets(
    session: AsyncSession = Depends(get_session),
    current_user: User = Depends(get_current_user),
):
    result = await session.exec(select(Sweet))
    return result.all()

@router.get("/search")
async def search_sweets(
    name: Optional[str] = Query(None),
    category: Optional[str] = Query(None),
    min_price: Optional[float] = Query(None),
    max_price: Optional[float] = Query(None),
    session: AsyncSession = Depends(get_session),
    current_user: User = Depends(get_current_user),
):
    query = select(Sweet)
    conditions = []
    
    if name:
        conditions.append(Sweet.name.ilike(f"%{name}%"))
    if category:
        conditions.append(Sweet.category.ilike(f"%{category}%"))
    if min_price is not None:
        conditions.append(Sweet.price >= min_price)
    if max_price is not None:
        conditions.append(Sweet.price <= max_price)
    
    if conditions:
        query = query.where(or_(*conditions))
    
    result = await session.exec(query)
    return result.all()

@router.post("/")
async def create_sweet(
    sweet_data: SweetCreate,
    session: AsyncSession = Depends(get_session),
    admin_user: User = Depends(get_admin_user),
):
    sweet = Sweet(**sweet_data.dict())
    session.add(sweet)
    await session.commit()
    await session.refresh(sweet)
    return sweet

@router.put("/{sweet_id}")
async def update_sweet(
    sweet_id: int,
    sweet_data: SweetUpdate,
    session: AsyncSession = Depends(get_session),
    admin_user: User = Depends(get_admin_user),
):
    sweet = await session.get(Sweet, sweet_id)
    if not sweet:
        raise HTTPException(status_code=404, detail="Sweet not found")
    
    update_data = sweet_data.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(sweet, field, value)
    
    session.add(sweet)
    await session.commit()
    await session.refresh(sweet)
    return sweet

@router.delete("/{sweet_id}")
async def delete_sweet(
    sweet_id: int,
    session: AsyncSession = Depends(get_session),
    admin_user: User = Depends(get_admin_user),
):
    sweet = await session.get(Sweet, sweet_id)
    if not sweet:
        raise HTTPException(status_code=404, detail="Sweet not found")
    
    await session.delete(sweet)
    await session.commit()
    return {"message": "Sweet deleted successfully"}

@router.post("/{sweet_id}/purchase")
async def purchase(
    sweet_id: int,
    session: AsyncSession = Depends(get_session),
    current_user: User = Depends(get_current_user),
):
    sweet = await session.get(Sweet, sweet_id)
    if not sweet:
        raise HTTPException(status_code=404, detail="Sweet not found")
    
    if sweet.quantity <= 0:
        raise HTTPException(status_code=400, detail="Out of stock")

    sweet.quantity -= 1
    session.add(sweet)
    await session.commit()
    return {"message": "Purchased", "remaining_quantity": sweet.quantity}
