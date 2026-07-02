from langchain_chroma import Chroma

from app.rag.embeddings import EmbeddingModel


class VectorStore:

    def __init__(self, workspace: str):

        embeddings = EmbeddingModel().get_model()

        persist_directory = f"{workspace}/chroma_db"

        self.db = Chroma(
            persist_directory=persist_directory,
            embedding_function=embeddings,
        )

    def add_documents(self, documents):

        self.db.add_documents(documents)

    def as_retriever(self, **kwargs):

        return self.db.as_retriever(**kwargs)