from pathlib import Path

from langchain_core.documents import Document

from app.rag.chunker import ResumeChunker
from app.rag.vector_store import VectorStore


class ResumeIngestor:

    def ingest(self, resume_id: str, workspace: str):

        text_file = Path(workspace) / "extracted_text.txt"

        with open(text_file, "r", encoding="utf-8") as f:
            text = f.read()

        chunks = ResumeChunker().split(text)

        documents = []

        for index, chunk in enumerate(chunks):

            documents.append(
                Document(
                    page_content=chunk,
                    metadata={
                        "resume_id": resume_id,
                        "chunk": index,
                    },
                )
            )

        vector_db = VectorStore(workspace)

        vector_db.add_documents(documents)

        return {
            "chunks": len(documents),
            "resume_id": resume_id,
        }