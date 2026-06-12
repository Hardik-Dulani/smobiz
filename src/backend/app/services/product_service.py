from sqlalchemy.orm import Session

from app.db.models import Product


# -----------------------
# CREATE PRODUCT
# -----------------------
def create_product(db: Session, business_id: int, name: str, default_price: float, stock: int = None):
    product = Product(
        business_id=business_id,
        name=name,
        default_price=default_price,
        stock=stock
    )

    db.add(product)
    db.commit()
    db.refresh(product)

    return product


# -----------------------
# GET PRODUCTS BY BUSINESS
# -----------------------
def get_products(db: Session, business_id: int):
    return db.query(Product).filter(
        Product.business_id == business_id
    ).all()