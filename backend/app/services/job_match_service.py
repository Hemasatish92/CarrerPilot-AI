import json
from pathlib import Path


from app.prompts.job_match import JOB_MATCH_PROMPT
from app.api.routes.settings import CURRENT_MODEL
from app.services.llm.factory import LLMFactory

class JobMatchService:

    @staticmethod
    def match(
        resume_id: str,
        job_description: str,
    ):

        workspace = Path("uploads") / resume_id

        resume_file = workspace / "extracted_text.txt"

        if not resume_file.exists():
            raise FileNotFoundError("Resume not found.")

        with open(resume_file, "r", encoding="utf-8") as f:
            resume_text = f.read()

        prompt = f"""
{JOB_MATCH_PROMPT}

Resume

{resume_text}

Job Description

{job_description}
"""

        llm = LLMFactory.get(CURRENT_MODEL)

        response = llm.invoke(prompt)

        content = response.content.strip()

        if content.startswith("```json"):
            content = content.replace("```json", "").replace("```", "").strip()

        elif content.startswith("```"):
            content = content.replace("```", "").strip()

        try:
            return json.loads(content)

        except Exception:
            return {
                "raw_response": content
            }