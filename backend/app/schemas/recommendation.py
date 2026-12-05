
from pydantic import BaseModel, Field


class RecommendationRequest(BaseModel):
    talk_id: int = Field(ge=0, description="TED Talk row index")
    top_n: int = Field(default=5, ge=1, le=20, description="Number of recommendations")
