from fastapi import APIRouter

from app.schemas.analyze import AnalyzeRequest
from app.schemas.response import APIResponse
from app.services.analysis_service import AnalysisService
from fastapi import Depends

from app.auth.dependencies import get_current_user
from app.database.models import User
router = APIRouter()


@router.post("/")
def analyze(
    request: AnalyzeRequest,
    current_user: User = Depends(get_current_user),
):

    result = AnalysisService.analyze(
        request.resume_id
    )

    return APIResponse(
        success=True,
        message="Resume analyzed successfully.",
        data=result,
    )