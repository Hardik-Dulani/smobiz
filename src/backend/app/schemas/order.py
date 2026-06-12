from pydantic import BaseModel
from typing import List, Optional


# -----------------------
# ORDER ITEM (CREATE)
# -----------------------
from pydantic import BaseModel
from typing import List, Optional


class OrderItemCreate(BaseModel):
    product_id: int
    quantity: int
    price: float
    discount: Optional[float] = 0


class OrderCreate(BaseModel):
    customer_name: str
    payment_type: str
    items: List[OrderItemCreate]
# -----------------------
# RESPONSE SCHEMAS
# -----------------------
class ProductResponse(BaseModel):
    id: int
    name: str

    class Config:
        from_attributes = True


class OrderItemResponse(BaseModel):
    product: ProductResponse
    quantity: int
    price: float
    discount: float

    class Config:
        from_attributes = True

class OrderResponse(BaseModel):
    id: int
    customer_name: Optional[str]
    total_amount: float
    status: str
    payment_type: str
    items: List[OrderItemResponse]

    class Config:
        from_attributes = True