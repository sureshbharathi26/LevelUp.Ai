from app.services.recommender import Recommender

def test_recommend():
    rec = Recommender()
    payload = {
        "skills": ["Python", "AWS"],
        "assessment_results": {"skills": {"Python": 0.4, "AWS": 0.3}}
    }
    res = rec.recommend(payload)
    assert "learning_path" in res
    assert len(res["learning_path"]) >= 1
