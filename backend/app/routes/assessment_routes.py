from flask import Blueprint, request, jsonify, current_app
from ..services.question_generator import QuestionGenerator
from ..models.assessment_model import AssessmentPayload

assessment_bp = Blueprint("assessment", __name__)

@assessment_bp.route("/generate", methods=["POST"])
def generate_assessment():
    """
    Body: {
      "skills": [...],
      "certifications": [...],
      "projects": [...],
      "summary": "..."
    }
    Returns assessments grouped by category with questions.
    """
    payload = request.get_json(silent=True) or {}
    try:
        _ = AssessmentPayload(**payload)  # Validation
    except Exception as e:
        return jsonify({"error": f"Invalid payload: {e}"}), 400

    generator = QuestionGenerator()
    assessments = generator.generate(payload)
    return jsonify(assessments), 200
