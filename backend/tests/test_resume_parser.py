from app.services.resume_parser import ResumeParser

def test_extract_basic():
    parser = ResumeParser()
    text = "Experienced in Python, React, AWS. Certified: AWS CCP. Project: E-commerce platform using React and Flask."
    result = parser.extract(text)
    assert "Python" in result["skills"]
    assert any("AWS" in c for c in result["certifications"])
    assert any("E-commerce" in p or "platform" in p for p in result["projects"])
