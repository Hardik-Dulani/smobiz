from fastapi import APIRouter, Depends, HTTPException, Body
from sqlalchemy.orm import Session
from pydantic import BaseModel

from app.db.database import get_db
from app.core.business_context import get_current_business
from app.services.order_service import (
    create_order,
    get_orders,
    update_order_status,
    update_order,
    delete_order,
)
from app.schemas.order import OrderCreate

router = APIRouter(
    prefix="/orders",
    tags=["Orders"],
)

# -----------------------
# CREATE ORDER
# -----------------------
@router.post("/")
def create_order_route(
    payload: OrderCreate,
    db: Session = Depends(get_db),
):
    order = create_order(db, payload)

    return {
        "success": True,
        "order_id": order.id,
    }


# -----------------------
# GET ORDERS
# -----------------------
@router.get("/")
def list_orders(
    db: Session = Depends(get_db),
    business = Depends(get_current_business),
):
    return get_orders(db, business.id)


# -----------------------
# UPDATE ORDER STATUS
# -----------------------
class OrderUpdateSchema(BaseModel):
    status: str
class OrderItemUpdateSchema(BaseModel):
    product_id: int
    quantity: float
    price: float
    discount: float = 0.0


class FullOrderUpdateSchema(BaseModel):
    customer_name: str
    payment_type: str
    status: str
    items: list[OrderItemUpdateSchema]

@router.patch("/{order_id}")
def update_status(
    order_id: int,
    data: OrderUpdateSchema,
    db: Session = Depends(get_db),
    business = Depends(get_current_business),
):
    updated = update_order_status(
        db,
        order_id,
        business.id,
        data.status,
    )

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Order not found",
        )

    return {
        "status": "success",
        "order_id": order_id,
    }

# -----------------------
# FULL ORDER UPDATE
# -----------------------
# -----------------------
# FULL ORDER UPDATE
# -----------------------
@router.put("/{order_id}")
async def update_order_route(
    order_id: int,
    payload: FullOrderUpdateSchema,
    db: Session = Depends(get_db),
    business=Depends(get_current_business),
):
    updated = update_order(
        db=db,
        order_id=order_id,
        business_id=business.id,
        payload=payload,
    )

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Order not found",
        )

    return {
        "success": True,
        "order_id": order_id,
    }
# -----------------------
# DELETE ORDER
# -----------------------
@router.delete("/{order_id}")
def delete_order_route(
    order_id: int,
    db: Session = Depends(get_db),
    business = Depends(get_current_business),
):
    deleted = delete_order(
        db=db,
        order_id=order_id,
        business_id=business.id,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Order not found",
        )

    return {
        "success": True,
        "order_id": order_id,
    }