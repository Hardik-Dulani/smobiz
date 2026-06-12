from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.core.business_context import get_current_business
from app.services.product_service import create_product, get_products
from app.schemas.product import ProductCreate
router = APIRouter()


# -----------------------
# CREATE PRODUCT
# -----------------------
@router.post("/products")
def add_product(
    payload: ProductCreate,
    db: Session = Depends(get_db),
    business = Depends(get_current_business)
):

    return create_product(
        db=db,
        business_id=business.id,
        name=payload.name,
        default_price=payload.default_price,
        stock=payload.stock
    )

# -----------------------
# GET PRODUCTS
# -----------------------
@router.get("/products")
def list_products(
    db: Session = Depends(get_db),
    business = Depends(get_current_business)
):

    return get_products(db, business.id)