from langgraph.graph import StateGraph, START, END

from agent.state import AgentState
from agent.node import (
    create_agent_node,
    create_tool_node
)
from agent.edge import create_agent_edges


def build_graph(llm, tools):

    # Create graph
    graph = StateGraph(AgentState)

    # Create nodes
    agent_node = create_agent_node(llm, tools)
    tool_node = create_tool_node(tools)

    # Register nodes
    graph.add_node("agent", agent_node)
    graph.add_node("tools", tool_node)

    # Starting point
    graph.add_edge(START, "agent")

    # Conditional routing
    create_agent_edges(graph)

    # Return to agent after tool execution
    graph.add_edge("tools", "agent")

    # Compile graph
    return graph.compile()