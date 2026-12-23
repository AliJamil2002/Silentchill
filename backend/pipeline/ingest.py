from pipeline.loader import load_doc
from pipeline.spliter import get_splitter
from pipeline.vectore import create_vector_store


def ingest_documents():
    """Load SOPs, split them, and store them in Qdrant."""

    documents = load_doc("data")

    splitter = get_splitter()
    chunks = splitter.split_documents(documents)

    print(f"Loaded documents: {len(documents)}")
    print(f"Created chunks: {len(chunks)}")

    vector_store = create_vector_store(chunks)

    print("Documents successfully stored in Qdrant.")

    return vector_store


