import json
from pathlib import Path

from app.prompts.resume_analysis import RESUME_ANALYSIS_PROMPT
from app.config.model_config import CURRENT_MODEL
from app.services.llm.factory import LLMFactory
class AnalysisService:

    @staticmethod
    def analyze(resume_id: str):

        workspace = Path("uploads") / resume_id

        text_file = workspace / "extracted_text.txt"

        if not text_file.exists():
            raise FileNotFoundError("Resume text not found.")

        with open(text_file, "r", encoding="utf-8") as f:
            resume_text = f.read()

        prompt = f"""
{RESUME_ANALYSIS_PROMPT}

Resume:

{resume_text}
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