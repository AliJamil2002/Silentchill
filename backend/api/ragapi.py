from fastapi import APIRouter, Request, HTTPException

from schemas.ragschema import RAGRequest, RAGResponse

router = APIRouter(prefix="/rag", tags=["RAG"])


@router.post("/ask", response_model=RAGResponse)
async def ask_question(data: RAGRequest, request: Request):

    try:
        rag_chain = request.app.state.rag_chain

        result = await rag_chain.ainvoke({
            "question": data.question
        })

        sources = []

        for doc in result["docs"]:
            sources.append({
                "title": doc.metadata.get("title"),
                "doc_id": doc.metadata.get("doc_id"),
                "page": doc.metadata.get("page"),
                "source": doc.metadata.get("source")
            })

        return {
            "answer": result["answer"],
            "sources": sources
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"RAG processing failed: {str(e)}"
        )
