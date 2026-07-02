from sqlalchemy.orm import Session

from app.database.models import User
from app.auth.password import hash_password
from app.auth.password import verify_password
from app.auth.jwt_handler import create_access_token


class AuthService:

    @staticmethod
    def register(
        db: Session,
        name: str,
        email: str,
        password: str,
    ):

        existing = (
            db.query(User)
            .filter(User.email == email)
            .first()
        )

        if existing:

            raise Exception("Email already registered.")

        user = User(
            name=name,
            email=email,
            password=hash_password(password),
        )

        db.add(user)
        db.commit()
        db.refresh(user)

        token = create_access_token(
            {
                "user_id": user.id,
                "email": user.email,
            }
        )

        return {
            "user": user,
            "token": token,
        }

    @staticmethod
    def login(
        db: Session,
        email: str,
        password: str,
    ):

        user = (
            db.query(User)
            .filter(User.email == email)
            .first()
        )

        if not user:
            raise Exception("Invalid credentials.")

        if not verify_password(
            password,
            user.password,
        ):
            raise Exception("Invalid credentials.")

        token = create_access_token(
            {
                "user_id": user.id,
                "email": user.email,
            }
        )

        return {
        "user": {
        "id": user.id,
        "name": user.name,
        "email": user.email,
        "created_at": user.created_at,
    },
    "token": token,
}