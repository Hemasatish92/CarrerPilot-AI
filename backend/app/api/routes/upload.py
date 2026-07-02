from fastapi import APIRouter
from fastapi import File
from fastapi import UploadFile
from fastapi import Depends

from app.schemas.response import APIResponse
from app.services.upload_service import UploadService

from app.auth.dependencies import get_current_user
from app.database.models import User

router = APIRouter()


@router.post("/")
def upload_resume(
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_user),
):

    result = UploadService.upload_resume(
        file=file,
        current_user=current_user,
    )

    return APIResponse(
        success=True,
        message="Resume uploaded successfully.",
        data=result,
    )