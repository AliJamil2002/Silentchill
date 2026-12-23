from langgraph.prebuilt import ToolNode


def create_agent_node(llm, tools):

    # Give tools to the LLM
    llm_with_tools = llm.bind_tools(tools)

    async def agent_node(state):

        response = await llm_with_tools.ainvoke(
            state["messages"]
        )

        return {
            "messages": [response]
        }

    return agent_node


def create_tool_node(tools):

    return ToolNode(tools)