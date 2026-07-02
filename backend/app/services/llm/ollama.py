from langchain_ollama import ChatOllama
from app.services.llm.base import BaseLLM


class OllamaLLM(BaseLLM):

    def __init__(self):

        self.model = ChatOllama(
            model="llama3"
        )

    def invoke(self, prompt):

        return self.model.invoke(prompt)