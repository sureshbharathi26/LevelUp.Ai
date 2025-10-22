from flask import Blueprint, request, jsonify
from ..services.recommender import Recommender

recommendation_bp = Blueprint("recommendation", __name__)

@recommendation_bp.route("/get", methods=["POST"])
def get_recommendations():
    """
    Body: {
      "skills": [...],
      "certifications": [...],
      "projects": [...],
      "assessment_results": {
          "skills": { "Python": 0.7, ... },  # scores 0-1
          "certifications": { "AWS CCP": 0.8, ... },
          "projects": { "E-commerce app": 0.6, ... }
      }
    }
    Returns learning path and suggested resources.
    """
    data = request.get_json(silent=True) or {}
    rec = Recommender()
    return jsonify(rec.recommend(data)), 200
