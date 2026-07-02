from fastapi import APIRouter

from app.schemas.chat import ChatRequest
from app.schemas.response import APIResponse
from app.services.chat_service import ChatService
from fastapi import Depends

from app.auth.dependencies import get_current_user
from app.database.models import User
router = APIRouter()


@router.post("/", response_model=APIResponse)
async def chat(
    request: ChatRequest,
    current_user: User = Depends(get_current_user),
):

    response = ChatService.chat(
        request.resume_id,
        request.question,
    )

    return APIResponse(
        success=True,
        message="Response generated successfully.",
        data=response,
    )