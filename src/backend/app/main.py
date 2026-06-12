from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.db.database import Base, engine
from app.routes import products, orders
from app.routes import users
from app.routes import auth

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # dev only
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
Base.metadata.create_all(bind=engine)


# register routers
app.include_router(products.router)
app.include_router(orders.router)
app.include_router(users.router)
app.include_router(auth.router)