from fastapi import APIRouter

router = APIRouter()

CURRENT_MODEL = "gemini"


@router.get("/model")
def get_model():
    return {
        "model": CURRENT_MODEL
    }


@router.post("/model")
def set_model(data: dict):

    global CURRENT_MODEL

    CURRENT_MODEL = data["model"]

    return {
        "success": True,
        "model": CURRENT_MODEL
    }