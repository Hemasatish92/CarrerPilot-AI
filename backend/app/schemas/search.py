from pydantic import BaseModel


class SearchRequest(BaseModel):
    resume_id: str
    question: str