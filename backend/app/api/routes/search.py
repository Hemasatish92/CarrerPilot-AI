from fastapi import APIRouter

from app.schemas.response import APIResponse
from app.schemas.search import SearchRequest
from app.services.search_service import SearchService

router = APIRouter()


@router.post("/", response_model=APIResponse)
async def search_resume(request: SearchRequest):

    results = SearchService.search(
        request.resume_id,
        request.question,
    )

    return APIResponse(
        success=True,
        message="Relevant chunks retrieved.",
        data=results,
    )