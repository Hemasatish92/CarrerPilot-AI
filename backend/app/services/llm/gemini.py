from app.services.llm.base import BaseLLM
from app.config.settings import settings
from langchain_google_genai import ChatGoogleGenerativeAI


class GeminiLLM(BaseLLM):

    def __init__(self):

        self.model = ChatGoogleGenerativeAI(
            model="gemini-2.5-flash",
            google_api_key=settings.GEMINI_API_KEY,
        )

    def invoke(self, prompt):

        return self.model.invoke(prompt)