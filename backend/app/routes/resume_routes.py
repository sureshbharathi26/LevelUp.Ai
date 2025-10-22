from flask import Blueprint, request, jsonify, current_app
from ..services.resume_parser import ResumeParser
from ..models.resume_model import ResumeExtraction

resume_bp = Blueprint("resume", __name__)

@resume_bp.route("/upload", methods=["POST"])
def upload_resume():
    """
    Accepts either:
    - multipart/form-data with a file under key 'file'
    - application/json with { "text": "..." }
    Returns parsed skills, certifications, projects, summary.
    """
    model_name = current_app.config.get("HF_MODEL")
    parser = ResumeParser(model_name=model_name)

    resume_text = None
    if "file" in request.files:
        file = request.files["file"]
        if file.filename.lower().endswith(".pdf"):
            extracted = parser.extract_from_pdf(file.stream)
        else:
            resume_text = file.read().decode("utf-8", errors="ignore")
            extracted = parser.extract(resume_text)
    return jsonify(ResumeExtraction(**extracted).model_dump()), 200


    if not resume_text:
        return jsonify({"error": "No resume text provided"}), 400

    extracted = parser.extract(resume_text)
    return jsonify(ResumeExtraction(**extracted).model_dump()), 200
