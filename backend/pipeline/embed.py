from langchain_huggingface import HuggingFaceEmbeddings
from functools import lru_cache
from config import settings

@lru_cache()
def get_embeddings(provider: str):
   
    if provider == settings.embedding_provider:
      return HuggingFaceEmbeddings(model_name=settings.embedding_model)
