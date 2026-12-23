from langgraph.prebuilt import tools_condition


def create_agent_edges(graph):

    graph.add_conditional_edges(
        "agent",
        tools_condition
    )