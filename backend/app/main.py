from fastapi import FastAPI
from sqlmodel import SQLModel
from app.database.session import engine
from app.routes import auth
from contextlib import asynccontextmanager
from app.routes import sweets

app = FastAPI(title="Sweet Shop Management System")

@app.on_event("startup")
async def on_startup():
    async with engine.begin() as conn:
        await conn.run_sync(SQLModel.metadata.create_all)
app.include_router(auth.router, prefix="/routes/auth", tags=["Auth"])
app.include_router(sweets.router, prefix="/api/sweets", tags=["Sweets"])

@app.get("/health")
def health():
    return {"status": "ok"}
