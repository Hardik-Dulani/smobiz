from fastapi import Depends
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.core.auth import get_current_user


def get_current_business(
    user=Depends(get_current_user),
):
    return user.business