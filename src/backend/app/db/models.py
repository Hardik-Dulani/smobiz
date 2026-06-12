from sqlalchemy import (
    Column,
    Integer,
    String,
    ForeignKey,
    Boolean,
    DateTime,
    Float,
)

from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from app.db.database import Base


# =========================================================
# BUSINESS
# =========================================================

class Business(Base):
    __tablename__ = "businesses"

    id = Column(Integer, primary_key=True, index=True)

    business_name = Column(
    String,
    nullable=False,
    index=True,
)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )

    products = relationship(
        "Product",
        back_populates="business",
        cascade="all, delete-orphan",
    )

    orders = relationship(
        "Order",
        back_populates="business",
        cascade="all, delete-orphan",
    )

    users = relationship(
        "User",
        back_populates="business",
        cascade="all, delete-orphan",
    )


# =========================================================
# USER
# =========================================================
class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)

    full_name = Column(
        String,
        nullable=False,
    )

    phone_number = Column(
    String,
    unique=True,
    index=True,
    nullable=False,
)

    phone_verified = Column(
        Boolean,
        default=False,
        nullable=False,
    )

    email = Column(
        String,
        nullable=True,
    )

    theme = Column(
        String,
        default="light",
        nullable=False,
    )

    business_id = Column(
        Integer,
        ForeignKey("businesses.id"),
        nullable=False,
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )

    business = relationship(
        "Business",
        back_populates="users",
    )


# =========================================================
# ORDER
# =========================================================

class Order(Base):
    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True)

    business_id = Column(
        Integer,
        ForeignKey("businesses.id"),
        nullable=False,
    )

    customer_name = Column(String)

    total_amount = Column(
        Float,
        nullable=False,
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )

    status = Column(String)

    payment_type = Column(String)

    # RELATIONSHIPS
    business = relationship(
        "Business",
        back_populates="orders",
    )

    items = relationship(
        "OrderItem",
        back_populates="order",
        cascade="all, delete-orphan",
    )


# =========================================================
# ORDER ITEM
# =========================================================

class OrderItem(Base):
    __tablename__ = "order_items"

    id = Column(Integer, primary_key=True, index=True)

    order_id = Column(
        Integer,
        ForeignKey("orders.id"),
        nullable=False,
    )

    product_id = Column(
        Integer,
        ForeignKey("products.id"),
        nullable=False,
    )

    quantity = Column(Integer, nullable=False)

    price = Column(Float, nullable=False)

    discount = Column(Float, default=0)

    # RELATIONSHIPS
    order = relationship(
        "Order",
        back_populates="items",
    )

    product = relationship(
        "Product",
        back_populates="order_items",
    )



# =========================================================
# PRODUCT
# =========================================================

class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)

    business_id = Column(
        Integer,
        ForeignKey("businesses.id"),
        nullable=False,
    )

    name = Column(String, nullable=False)

    default_price = Column(Float, nullable=False)

    stock = Column(Integer, nullable=True)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )

    # RELATIONSHIPS
    business = relationship(
        "Business",
        back_populates="products",
    )

    order_items = relationship(
        "OrderItem",
        back_populates="product",
    )
