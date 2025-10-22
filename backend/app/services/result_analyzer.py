from typing import Dict

class ResultAnalyzer:
    """
    Example stub to normalize assessment results.
    Input format:
    {
      "skills": { "Python": 0.6, ... },
      "certifications": { "AWS CCP": 0.8, ... },
      "projects": { "E-comm": 0.5, ... }
    }
    """
    def normalize(self, results: Dict) -> Dict:
        def clamp(x): return max(0.0, min(1.0, float(x)))
        return {
            k: {kk: clamp(vv) for kk, vv in (results.get(k, {}) or {}).items()}
            for k in ["skills", "certifications", "projects"]
        }
