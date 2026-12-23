from pydantic import BaseModel
from typing import Optional


class RAGRequest(BaseModel):
    question: str


class SourceResponse(BaseModel):
    title: Optional[str] = None
    doc_id: Optional[str] = None
    page: Optional[int] = None
    source: Optional[str] = None


class RAGResponse(BaseModel):
    answer: str
    sources: list[SourceResponse]