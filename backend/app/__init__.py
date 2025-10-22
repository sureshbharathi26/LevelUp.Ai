import os
from flask import Flask
from flask_cors import CORS
from dotenv import load_dotenv

def create_app():
    load_dotenv()
    app = Flask(__name__, static_folder="static", template_folder="templates")
    CORS(app)

    # Config
    app.config["SECRET_KEY"] = os.getenv("SECRET_KEY", "dev")
    app.config["HF_MODEL"] = os.getenv("HF_MODEL", "dslim/bert-base-NER")

    # Register blueprints
    from .routes.resume_routes import resume_bp
    from .routes.assessment_routes import assessment_bp
    from .routes.recommendation_routes import recommendation_bp

    app.register_blueprint(resume_bp, url_prefix="/api/resume")
    app.register_blueprint(assessment_bp, url_prefix="/api/assessment")
    app.register_blueprint(recommendation_bp, url_prefix="/api/recommendations")

    return app
