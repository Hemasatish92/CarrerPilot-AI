from fastapi import APIRouter

from app.schemas.response import APIResponse

router = APIRouter()


@router.get("/", response_model=APIResponse)
async def get_available_models():
    return APIResponse(
        success=True,
        message="Available AI models.",
        data={
            "models": [
                {
                    "id": "gemini",
                    "name": "Google Gemini",
                    "available": False,
                },
                {
                    "id": "gpt",
                    "name": "OpenAI GPT",
                    "available": False,
                },
                {
                    "id": "ollama",
                    "name": "Ollama (Llama 3)",
                    "available": False,
                },
            ]
        },
    )