from pathlib import Path

from app.services.llm.factory import LLMFactory
from app.config.model_config import CURRENT_MODEL
from app.rag.retriever import ResumeRetriever
from app.prompts.chat import CHAT_PROMPT
from app.api.routes.settings import CURRENT_MODEL
from app.services.llm.factory import LLMFactory
class ChatService:

    @staticmethod
    def chat(resume_id: str, question: str):

        workspace = Path("uploads") / resume_id

        retriever = ResumeRetriever(str(workspace))

        docs = retriever.search(question)

        context = "\n\n".join(
            doc.page_content
            for doc in docs
        )

        prompt = CHAT_PROMPT.format(
    context=context,
    question=question,
)


        llm = LLMFactory.get(CURRENT_MODEL)

        response = llm.invoke(prompt)

        return {
            "answer": response.content,
            "sources": [
                {
                    "chunk": doc.metadata["chunk"],
                    "resume_id": doc.metadata["resume_id"],
                }
                for doc in docs
            ]
        }