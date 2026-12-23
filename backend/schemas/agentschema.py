from pydantic import BaseModel, Field


class AgentRequest(BaseModel):
    message: str = Field(
        ...,
        min_length=1,
        description="Question or instruction for the SilentChill AI Agent"
    )


class AgentResponse(BaseModel):
    answer: str