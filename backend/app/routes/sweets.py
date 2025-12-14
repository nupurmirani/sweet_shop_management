from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database.session import get_session
from app.models.sweet_model import Sweet

router = APIRouter()
@router.post("/")
async def add_sweet(
    name: str,
    category: str,
    price: float,
    quantity: int,
    session: AsyncSession = Depends(get_session)
):
    sweet = Sweet(
        name=name,
        category=category,
        price=price,
        quantity=quantity
    )
    session.add(sweet)
    await session.commit()
    await session.refresh(sweet)
    return sweet
@router.get("/")
async def list_sweets(session: AsyncSession = Depends(get_session)):
    result = await session.exec(select(Sweet))
    return result.all()
@router.post("/{sweet_id}/purchase")
async def purchase_sweet(
    sweet_id: int,
    quantity: int,
    session: AsyncSession = Depends(get_session)
):
    sweet = await session.get(Sweet, sweet_id)
    if not sweet:
        raise HTTPException(status_code=404, detail="Sweet not found")

    if sweet.quantity < quantity:
        raise HTTPException(status_code=400, detail="Not enough stock")

    sweet.quantity -= quantity
    session.add(sweet)
    await session.commit()
    return {"message": "Purchase successful"}
@router.post("/{sweet_id}/restock")
async def restock_sweet(
    sweet_id: int,
    quantity: int,
    session: AsyncSession = Depends(get_session)
):
    sweet = await session.get(Sweet, sweet_id)
    if not sweet:
        raise HTTPException(status_code=404, detail="Sweet not found")

    sweet.quantity += quantity
    session.add(sweet)
    await session.commit()
    return {"message": "Restock successful"}
@router.delete("/{sweet_id}")
async def delete_sweet(
    sweet_id: int,
    session: AsyncSession = Depends(get_session)
):
    sweet = await session.get(Sweet, sweet_id)
    if not sweet:
        raise HTTPException(status_code=404, detail="Sweet not found")

    await session.delete(sweet)
    await session.commit()
    return {"message": "Sweet deleted"}
