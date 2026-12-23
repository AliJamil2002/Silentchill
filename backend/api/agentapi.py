from fastapi import APIRouter, HTTPException, Request

from schemas.agentschema import AgentRequest, AgentResponse


router = APIRouter(
    prefix="/agent",
    tags=["AI Agent"]
)


@router.post("/chat", response_model=AgentResponse)
async def chat(data: AgentRequest, request: Request):

    # Access the LangGraph agent from FastAPI application state
    agent = request.app.state.agent

    try:
        # Invoke the AI agent
        result = await agent.ainvoke(
            {
                "messages": [
                    {
                        "role": "user",
                        "content": data.message
                    }
                ]
            }
        )

        # Get the messages returned by LangGraph
        messages = result["messages"]

        # Get the final AI response
        final_message = messages[-1]

        answer = final_message.content

        # Convert response to string if content is a list
        if isinstance(answer, list):
            answer = " ".join(
                item.get("text", "")
                if isinstance(item, dict)
                else str(item)
                for item in answer
            )

        return AgentResponse(
            answer=str(answer)
        )

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )