from langchain_qdrant import QdrantVectorStore
from qdrant_client import QdrantClient
from langchain_classic.retrievers import EnsembleRetriever

from pipeline.embed import get_embeddings
from pipeline.loader import load_doc
from pipeline.spliter import get_splitter
from pipeline.bm25 import bm25_retriever
from config import settings


def get_retriever():
    """Connect to existing vectors and create a hybrid retriever."""

    client = QdrantClient(
        url=settings.qdrant_url,
        api_key=settings.qdrant_api_key or None,
        timeout=120,
    )

    embeddings = get_embeddings(settings.embedding_provider)

    vector_store = QdrantVectorStore(
        client=client,
        collection_name=settings.qdrant_collection,
        embedding=embeddings,
    )

    vector_retriever = vector_store.as_retriever(
        search_kwargs={"k": 3}
    )

    # Load local documents for BM25 keyword search.
    documents = load_doc("data")
    splitter = get_splitter()
    chunks = splitter.split_documents(documents)

    keyword_retriever = bm25_retriever(chunks)

    ensemble_retriever = EnsembleRetriever(
        retrievers=[vector_retriever, keyword_retriever],
        weights=[0.5, 0.5],
    )

    return ensemble_retriever