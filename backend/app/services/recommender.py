from typing import Dict, List
from .result_analyzer import ResultAnalyzer

LEARNING_RESOURCES = {
    "Python": [
        {"title": "Effective Python", "type": "Book", "level": "Intermediate"},
        {"title": "Python Data Structures", "type": "Course", "level": "Beginner"}
    ],
    "AWS": [
        {"title": "AWS Well-Architected Labs", "type": "Labs", "level": "Intermediate"},
        {"title": "AWS CCP Prep", "type": "Course", "level": "Beginner"}
    ],
    "React": [
        {"title": "React Docs Beta", "type": "Docs", "level": "Intermediate"},
        {"title": "Fullstack React", "type": "Course", "level": "Intermediate"}
    ]
}

class Recommender:
    def __init__(self):
        self.analyzer = ResultAnalyzer()

    def recommend(self, payload: Dict) -> Dict:
        normalized = self.analyzer.normalize(payload.get("assessment_results", {}))
        skills_scores = normalized.get("skills", {})
        gaps = sorted(skills_scores.items(), key=lambda x: x[1])[:5]  # weakest skills

        learning_path = []
        for skill, score in gaps:
            resources = LEARNING_RESOURCES.get(skill, [])
            learning_path.append({
                "skill": skill,
                "current_score": score,
                "goal": min(1.0, score + 0.3),
                "resources": resources[:3],
                "plan": [
                    "Week 1: fundamentals refresh and coding exercises",
                    "Week 2: build a small project focusing on one core pattern",
                    "Week 3: review, refactor, and add tests"
                ]
            })

        # Simple suggestions based on certifications/projects presence
        certs = payload.get("certifications", [])
        projects = payload.get("projects", [])
        suggestions = []
        if certs:
            suggestions.append("Align hands-on tasks with certification domains and map outcomes to exam objectives.")
        if projects:
            suggestions.append("Document architecture decisions and add monitoring/alerts to showcase operational maturity.")

        return {
            "learning_path": learning_path,
            "suggestions": suggestions
        }
