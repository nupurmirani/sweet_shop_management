from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.auth import router as auth_router
from app.routes.sweets import router as sweets_router
from app.routes.inventory import router as inventory_router
from app.database.session import init_db
from app.core.config import settings

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def on_startup():
    await init_db()

app.include_router(auth_router, prefix=f"{settings.api_v1_prefix}/auth", tags=["Auth"])
app.include_router(sweets_router, prefix=f"{settings.api_v1_prefix}/sweets", tags=["Sweets"])
app.include_router(inventory_router, prefix=f"{settings.api_v1_prefix}/sweets", tags=["Inventory"])
