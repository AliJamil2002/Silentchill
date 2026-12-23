from agent.graph import build_graph


def create_silentchill_graph(
    llm,
    ml_tool,
    rag_tool,
    web_tool
):

    tools = [
        ml_tool,
        rag_tool,
        web_tool
    ]

    agent = build_graph(
        llm=llm,
        tools=tools
    )

    return agent