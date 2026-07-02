from app.services.llm.gemini import GeminiLLM
from app.services.llm.ollama import OllamaLLM
from app.services.llm.openai import OpenAILLM


class LLMFactory:

    @staticmethod
    def get(model_name: str):

        model_name = model_name.lower()

        if model_name == "ollama":

            return OllamaLLM()

        if model_name == "openai":

            return OpenAILLM()

        return GeminiLLM()