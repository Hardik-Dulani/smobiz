from fastapi import APIRouter, HTTPException
from sqlalchemy.orm import Session
from fastapi import Depends

from app.db.database import get_db
from app.db.models import User
from app.db.models import Business
from app.schemas.auth import LoginRequest
from app.db.models import User
from app.core.otp_store import otp_store
from app.schemas.auth import (
    SendOtpRequest,
    VerifyOtpRequest,
    RegisterRequest,
)

from app.schemas.auth import VerifyLoginRequest
from app.core.auth import create_access_token


from app.services.auth_service import (
    generate_otp,
)

from app.core.otp_store import otp_store
from app.core.auth import create_access_token

router = APIRouter(
    prefix="/auth",
    tags=["Auth"],
)

@router.post("/send-otp")
def send_otp(payload: SendOtpRequest):

    generate_otp(
        payload.phone_number
    )

    return {
        "message": "OTP sent"
    }

@router.post("/verify-otp")
def verify_otp(
    payload: VerifyOtpRequest,
    db: Session = Depends(get_db),
):

    saved_otp = otp_store.get(
        payload.phone_number
    )

    if saved_otp != payload.otp:
        return {
            "success": False
        }

    user = (
        db.query(User)
        .filter(
            User.phone_number
            == payload.phone_number
        )
        .first()
    )

    if not user:
        return {
            "success": True,
            "registered": False,
        }

    token = create_access_token(
        user.id
    )

    return {
        "success": True,
        "registered": True,
        "token": token,
        "user": {
            "id": user.id,
            "name": user.full_name,
            "theme": user.theme,
        },
    }


@router.post("/register")
def register(payload: RegisterRequest, db: Session = Depends(get_db),):
    User
    existing = (
        db.query(User)
        .filter(
            User.phone_number
            == payload.phone_number
        )
        .first()
    )

    if existing:
        raise HTTPException(
            status_code=400,
            detail="Phone number already registered",
        )
    business = Business(
        business_name=payload.business_name
    )

    db.add(business)

    db.commit()

    db.refresh(business)
    user = User(
    full_name=payload.full_name,
    phone_number=payload.phone_number,
    phone_verified=True,
    email=payload.email,
    theme="light",
    business_id=business.id,
)

    db.add(user)

    db.commit()

    db.refresh(user)
    token = create_access_token(
    user.id
)

    return {
        "access_token": token,
        "user": {
            "id": user.id,
            "name": user.full_name,
            "theme": user.theme,
            "business_name": business.business_name,
        },
    }

@router.post("/login/request-otp")
def request_login_otp(
    payload: LoginRequest,
    db: Session = Depends(get_db),
):
    user = (
        db.query(User)
        .filter(
            User.phone_number == payload.phone_number
        )
        .first()
    )

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found",
        )

    generate_otp(
        payload.phone_number
    )

    return {
        "success": True,
        "message": "OTP sent",
    }

@router.post("/login/verify-otp")
def verify_login_otp(
    payload: VerifyLoginRequest,
    db: Session = Depends(get_db),
):
    saved_otp = otp_store.get(
        payload.phone_number
    )

    if saved_otp != payload.otp:
        raise HTTPException(
            status_code=400,
            detail="Invalid OTP",
        )

    user = (
        db.query(User)
        .filter(
            User.phone_number
            == payload.phone_number
        )
        .first()
    )

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found",
        )

    token = create_access_token(
        user.id
    )

    return {
        "access_token": token,
        "user": {
            "id": user.id,
            "name": user.full_name,
            "theme": user.theme,
            "business_name": user.business.business_name,
        },
    }