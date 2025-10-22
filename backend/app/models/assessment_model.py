from typing import List, Dict, Any
from pydantic import BaseModel

class AssessmentPayload(BaseModel):
    skills: List[str] = []
    certifications: List[str] = []
    projects: List[str] = []
    summary: str = ""

class AssessmentQuestion(BaseModel):
    type: str
    prompt: str
    options: List[str] | None = None
    answer: int | None = None
    rubric: str | None = None

class Assessment(BaseModel):
    category: str
    description: str
    questions: List[AssessmentQuestion]

class AssessmentsResponse(BaseModel):
    assessments: List[Assessment]
