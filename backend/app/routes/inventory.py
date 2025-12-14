from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from app.database.session import get_session
from app.models.sweet_model import Sweet
from app.dependencies import get_admin_user
from app.models.user_model import User

router = APIRouter()

class RestockRequest(BaseModel):
    quantity: int

@router.post("/{sweet_id}/restock")
async def restock_sweet(
    sweet_id: int,
    restock_data: RestockRequest,
    session: AsyncSession = Depends(get_session),
    admin_user: User = Depends(get_admin_user),
):
    if restock_data.quantity <= 0:
        raise HTTPException(status_code=400, detail="Quantity must be greater than 0")
    
    sweet = await session.get(Sweet, sweet_id)
    if not sweet:
        raise HTTPException(status_code=404, detail="Sweet not found")
    
    sweet.quantity += restock_data.quantity
    session.add(sweet)
    await session.commit()
    await session.refresh(sweet)
    return {
        "message": "Sweet restocked successfully",
        "new_quantity": sweet.quantity
    }

