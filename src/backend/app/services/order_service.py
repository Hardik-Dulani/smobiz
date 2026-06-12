from sqlalchemy.orm import Session

from app.db.models import Order, Product, OrderItem
from sqlalchemy.orm import Session

from app.db.models import Order, OrderItem
from app.schemas.order import OrderCreate


def create_order(
    db: Session,
    payload: OrderCreate,
):
    # TEMP hardcoded business_id
    # replace later with auth/business context
    business_id = 1

    total_amount = 0

    for item in payload.items:
        line_total = (
            item.price * item.quantity
        ) - (item.discount or 0)

        total_amount += line_total

    order = Order(
        business_id=business_id,
        customer_name=payload.customer_name,
        payment_type=payload.payment_type,
        total_amount=total_amount,
        status="pending",
    )

    db.add(order)
    db.flush()

    for item in payload.items:
        order_item = OrderItem(
            order_id=order.id,
            product_id=item.product_id,
            quantity=item.quantity,
            price=item.price,
            discount=item.discount or 0,
        )

        db.add(order_item)

    db.commit()
    db.refresh(order)

    return order
# -----------------------
# GET ORDERS BY BUSINESS
# -----------------------
# Updated get_orders in your service file
def get_orders(db: Session, business_id: int):
    orders = (
        db.query(Order)
        .filter(Order.business_id == business_id)
        .order_by(Order.created_at.desc())
        .all()
    )

    result = []

    for o in orders:
        result.append({
            "id": o.id,
            "customer_name": o.customer_name,
            "total_amount": o.total_amount,
            "status": o.status,
            "payment_type": o.payment_type,
            "created_at": o.created_at,

            "items": [
                {
                    "id": i.id,
                    "product_id": i.product.id,
                    "product_name": i.product.name,
                    "quantity": i.quantity,
                    "price": i.price,
                    "discount": i.discount,
                }
                for i in o.items
            ]
        })

    return result

# -----------------------
# UPDATE ORDER STATUS
# -----------------------
def update_order_status(db: Session, order_id: int, business_id: int, status: str):
    order = db.query(Order).filter(Order.id == order_id, Order.business_id == business_id).first()
    if not order:
        return None
    
    order.status = status
    db.commit()
    db.refresh(order)
    return order

# -----------------------
# FULL ORDER UPDATE
# -----------------------
def update_order(
    db: Session,
    order_id: int,
    business_id: int,
    payload,
):
    order = (
        db.query(Order)
        .filter(
            Order.id == order_id,
            Order.business_id == business_id,
        )
        .first()
    )

    if not order:
        return None

    # -----------------------
    # UPDATE MAIN ORDER
    # -----------------------
    order.customer_name = payload.customer_name
    order.payment_type = payload.payment_type
    order.status = payload.status

    # -----------------------
    # DELETE OLD ITEMS
    # -----------------------
    db.query(OrderItem).filter(
        OrderItem.order_id == order.id
    ).delete()

    total_amount = 0

    # -----------------------
    # CREATE NEW ITEMS
    # -----------------------
    for item in payload.items:

        line_total = (
            item.price * item.quantity
        ) - (item.discount or 0)

        total_amount += line_total

        order_item = OrderItem(
            order_id=order.id,
            product_id=item.product_id,
            quantity=item.quantity,
            price=item.price,
            discount=item.discount or 0,
        )

        db.add(order_item)

    # -----------------------
    # UPDATE TOTAL
    # -----------------------
    order.total_amount = total_amount

    db.commit()
    db.refresh(order)

    return order

# -----------------------
# DELETE ORDER
# -----------------------
def delete_order(
    db: Session,
    order_id: int,
    business_id: int,
):
    order = (
        db.query(Order)
        .filter(
            Order.id == order_id,
            Order.business_id == business_id,
        )
        .first()
    )

    if not order:
        return None

    # delete order items first
    db.query(OrderItem).filter(
        OrderItem.order_id == order.id
    ).delete()

    # delete order
    db.delete(order)

    db.commit()

    return True