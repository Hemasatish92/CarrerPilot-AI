from pathlib import Path

from app.rag.retriever import ResumeRetriever


class SearchService:

    @staticmethod
    def search(resume_id: str, question: str):

        workspace = Path("uploads") / resume_id

        retriever = ResumeRetriever(str(workspace))

        docs = retriever.search(question)

        return [
            {
                "content": doc.page_content,
                "chunk_number": doc.metadata["chunk"],
                "resume_id": doc.metadata["resume_id"],
            }
            for doc in docs
        ]