from fastapi import APIRouter

from app.schemas.report import ReportRequest
from app.schemas.response import APIResponse
from app.services.report_service import ReportService
from fastapi import Depends

from app.auth.dependencies import get_current_user
from app.database.models import User

router = APIRouter()


@router.post("/", response_model=APIResponse)
async def generate_report(
    request: ReportRequest,
    current_user: User = Depends(get_current_user),
):

    result = ReportService.generate(
        request.resume_id,
        request.job_description,
    )

    return APIResponse(
        success=True,
        message="Report generated successfully.",
        data=result,
    )