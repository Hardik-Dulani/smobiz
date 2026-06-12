from datetime import datetime, timedelta

from jose import jwt, JWTError

from fastapi import (
    Depends,
    HTTPException,
)

from fastapi.security import HTTPBearer

from sqlalchemy.orm import Session

from app.db.database import get_db
from app.db.models import User


# =========================
# CONFIG
# =========================

SECRET_KEY = "super-secret-key-change-later"

ALGORITHM = "HS256"

ACCESS_TOKEN_EXPIRE_DAYS = 30

security = HTTPBearer()


# =========================
# JWT CREATION
# =========================

def create_access_token(user_id: int):
    expire = datetime.utcnow() + timedelta(
        days=ACCESS_TOKEN_EXPIRE_DAYS
    )

    payload = {
        "sub": str(user_id),
        "exp": expire,
    }

    return jwt.encode(
        payload,
        SECRET_KEY,
        algorithm=ALGORITHM,
    )


# =========================
# JWT DECODE
# =========================

from jose import jwt, JWTError

def decode_token(token: str):
    try:
        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM],
        )

        return payload

    except JWTError:
        return None
# =========================
# CURRENT USER
# =========================


security = HTTPBearer()


def get_current_user(
    token=Depends(security),
    db: Session = Depends(get_db),
):

    payload = decode_token(
        token.credentials
    )

    user = (
        db.query(User)
        .filter(
            User.id == int(payload["sub"])
        )
        .first()
    )

    if not user:
        raise HTTPException(
            status_code=401,
            detail="Invalid token",
        )

    return user