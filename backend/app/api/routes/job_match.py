from fastapi import APIRouter

from app.schemas.job_match import JobMatchRequest
from app.schemas.response import APIResponse
from app.services.job_match_service import JobMatchService
from fastapi import Depends

from app.auth.dependencies import get_current_user
from app.database.models import User
router = APIRouter()


@router.post("/", response_model=APIResponse)
async def job_match(
    request: JobMatchRequest,
    current_user: User = Depends(get_current_user),
):

    result = JobMatchService.match(
        request.resume_id,
        request.job_description,
    )

    return APIResponse(
        success=True,
        message="Job matching completed successfully.",
        data=result,
    )