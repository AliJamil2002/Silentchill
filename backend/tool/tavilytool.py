from langchain_core.tools import tool
from langchain_tavily import TavilySearch


@tool
def search_cold_chain_information(query: str) -> str:
    """
    Search the web for pharmaceutical cold-chain logistics information,
    temperature excursions, silent failures, and safety guidelines.

    Args:
        query: The question or topic to search for.

    Returns:
        Relevant web search results.
    """

    tavily = TavilySearch(
        max_results=3,
        topic="general",
        search_depth="basic",
    )

    results = tavily.invoke({
        "query": query
    })

    return str(results)