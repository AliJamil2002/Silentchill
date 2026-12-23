from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnablePassthrough

from pipeline.llm import get_llm
from pipeline.retrieve import get_retriever


def format_docs(docs):
    return "\n\n".join(doc.page_content for doc in docs)


def get_rag_pipeline():

    retriever = get_retriever()
    llm = get_llm()

    prompt = ChatPromptTemplate.from_template("""
    You are SilentChill, an AI assistant for pharmaceutical
    cold-chain logistics.

    Answer the question using the provided context.
    Do not invent SOP requirements.
    If the context is insufficient, say so clearly.

    Context:
    {context}

    Question:
    {question}

    Answer:
    """)

    answer_chain = (
        {
            "context": lambda x: format_docs(x["docs"]),
            "question": lambda x: x["question"]
        }
        | prompt
        | llm
        | StrOutputParser()
    )

    rag_chain = (
        RunnablePassthrough.assign(
            docs=lambda x: retriever.invoke(x["question"])
        )
        | RunnablePassthrough.assign(
            answer=answer_chain
        )
    )

    return rag_chain


