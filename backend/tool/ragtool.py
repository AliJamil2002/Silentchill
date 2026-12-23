from langchain_core.tools import tool


def create_rag_tool(rag_chain):
    @tool
    def silentchill_rag_tool(question: str) -> str:
        """
        Retrieve pharmaceutical cold-chain SOPs and guidelines
        to answer questions about temperature excursions,
        cold-chain risks, handling procedures, and compliance.

        Use this tool when the user asks for procedural guidance
        or questions that require information from cold-chain documents.
        """
        response = rag_chain.invoke({"question": question})
        return response["answer"]

    return silentchill_rag_tool