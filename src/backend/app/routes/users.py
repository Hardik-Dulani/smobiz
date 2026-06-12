from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.schemas.user import ThemeUpdate
from app.services.user_service import update_theme
from app.db.models import User
router = APIRouter(prefix="/users")
from app.schemas.user import ThemeUpdate
from app.db.models import User
from app.core.themes import ALLOWED_THEMES

@router.put("/{user_id}/theme")
def change_theme(
    user_id: int,
    payload: ThemeUpdate,
    db: Session = Depends(get_db),
):
    user = (
        db.query(User)
        .filter(User.id == user_id)
        .first()
    )

    if not user:
        return {"error": "User not found"}

    user.theme = payload.theme

    db.commit()

    return {
        "theme": user.theme
    }

@router.get("/{user_id}/theme")
def get_theme(
    user_id: int,
    db: Session = Depends(get_db),
):
    user = (
        db.query(User)
        .filter(User.id == user_id)
        .first()
    )

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found",
        )

    return {
        "theme": user.theme,
    }