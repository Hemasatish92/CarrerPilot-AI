from langchain_openai import ChatOpenAI

from app.config.settings import settings

from app.services.llm.base import BaseLLM


class OpenAILLM(BaseLLM):

    def __init__(self):

        self.model = ChatOpenAI(
            model="gpt-4.1-mini",
            api_key=settings.OPENAI_API_KEY,
        )

    def invoke(self, prompt):

        return self.model.invoke(prompt)