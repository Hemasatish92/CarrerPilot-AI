from app.rag.vector_store import VectorStore


class ResumeRetriever:

    def __init__(self, workspace: str):

        self.retriever = (
            VectorStore(workspace)
            .as_retriever(
                search_kwargs={"k": 4}
            )
        )

    def search(self, query: str):

        return self.retriever.invoke(query)