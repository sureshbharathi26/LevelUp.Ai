from typing import List, Dict, Any
from pydantic import BaseModel

class Resource(BaseModel):
    title: str
    type: str
    level: str | None = None

class LearningPlanItem(BaseModel):
    skill: str
    current_score: float
    goal: float
    resources: List[Resource]
    plan: List[str]

class RecommendationResponse(BaseModel):
    learning_path: List[LearningPlanItem]
    suggestions: List[str]
