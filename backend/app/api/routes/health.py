from fastapi import APIRouter

from app.core.config import settings
from app.schemas.response import APIResponse

router = APIRouter()


@router.get("/", response_model=APIResponse)
async def health_check():
    return APIResponse(
        success=True,
        message="Application is running.",
        data={
            "status": "healthy",
            "application": settings.APP_NAME,
            "version": settings.APP_VERSION,
        },
    )