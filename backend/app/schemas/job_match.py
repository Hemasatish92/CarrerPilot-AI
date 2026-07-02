from pydantic import BaseModel


class JobMatchRequest(BaseModel):
    resume_id: str
    job_description: str