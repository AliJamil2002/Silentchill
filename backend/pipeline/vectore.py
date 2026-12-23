from langchain_qdrant import QdrantVectorStore
from langchain_core.documents import Document
from qdrant_client import QdrantClient

from pipeline.embed import get_embeddings
from config import settings


def create_vector_store(
    documents: list[Document],
) -> QdrantVectorStore:
    """Create a Qdrant collection and upload document chunks."""

    embeddings = get_embeddings(settings.embedding_provider)

    client = QdrantClient(
        url=settings.qdrant_url,
        api_key=settings.qdrant_api_key ,
        timeout=120,
    )

    vector_store = QdrantVectorStore.from_documents(
        documents=documents,
        embedding=embeddings,
        client=client,
        collection_name=settings.qdrant_collection,
        batch_size=32,
    )

    return vector_store

