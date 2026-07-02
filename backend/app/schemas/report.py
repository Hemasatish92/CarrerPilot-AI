from pydantic import BaseModel


class ReportRequest(BaseModel):
    resume_id: str
    job_description: str | None = None