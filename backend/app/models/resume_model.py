from pydantic import BaseModel
from typing import List, Optional, Dict, Any


class ResumeExtraction(BaseModel):
    skills: List[str]
    certifications: List[str]
    projects: List[str]
    summary: str
    # Optional detailed projects with title & tech_stack (kept for richer clients)
    projects_detail: Optional[List[Dict[str, Any]]] = None
