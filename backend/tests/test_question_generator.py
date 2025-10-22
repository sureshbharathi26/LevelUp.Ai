from app.services.question_generator import QuestionGenerator

def test_generate_assessment():
    gen = QuestionGenerator()
    payload = {
        "skills": ["Python", "React"],
        "certifications": ["AWS CCP"],
        "projects": ["E-commerce platform"],
        "summary": "Software engineer"
    }
    res = gen.generate(payload)
    assert len(res["assessments"]) == 3
    assert any(a["category"] == "Skills" for a in res["assessments"])
