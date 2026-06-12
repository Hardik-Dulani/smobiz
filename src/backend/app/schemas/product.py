from pydantic import BaseModel

class ProductCreate(BaseModel):
    name: str
    default_price: float
    stock: int | None = None