from pydantic import BaseModel


class ChatRequest(BaseModel):

    resume_id: str

    question: str