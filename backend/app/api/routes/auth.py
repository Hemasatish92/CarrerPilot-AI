from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.auth import RegisterRequest
from app.schemas.auth import LoginRequest
from app.auth.dependencies import get_current_user
from app.database.models import User
from app.auth.auth_service import AuthService

router = APIRouter()


@router.post("/register")
def register(
    request: RegisterRequest,
    db: Session = Depends(get_db),
):

    try:

        result = AuthService.register(
            db,
            request.name,
            request.email,
            request.password,
        )

        return {
            "success": True,
            "data": result,
        }

    except Exception as e:

        raise HTTPException(
            status_code=400,
            detail=str(e),
        )


@router.post("/login")
def login(
    request: LoginRequest,
    db: Session = Depends(get_db),
):

    try:

        result = AuthService.login(
            db,
            request.email,
            request.password,
        )

        return {
            "success": True,
            "data": result,
        }

    except Exception as e:

        raise HTTPException(
            status_code=401,
            detail=str(e),
        )
@router.get("/me")
def me(
    current_user: User = Depends(get_current_user),
):

    return {
        "success": True,
        "data": {
            "id": current_user.id,
            "name": current_user.name,
            "email": current_user.email,
            "created_at": current_user.created_at,
        },
    }