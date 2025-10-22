import re
from typing import List, Dict, Any
from transformers import pipeline
from ..services.question_generator import QuestionGenerator
from PyPDF2 import PdfReader

# Default tech skills to match against resumes
DEFAULT_SKILLS = [
    "python", "java", "javascript", "typescript", "react", "node", "express",
    "flask", "django", "html", "css", "sql", "postgresql", "mysql",
    "mongodb", "aws", "azure", "gcp", "docker", "kubernetes", "git",
    "ml", "machine learning", "nlp", "pytorch", "tensorflow", "sklearn",
    "angular", "vue", "spring", "dotnet", "c#", "c++", "go", "rust",
    "redis", "kafka", "jenkins", "terraform", "ansible"
]

class ResumeParser:
    def __init__(self, model_name: str = "dslim/bert-base-NER"):
        self.model_name = model_name
        self.ner = None
        try:
            self.ner = pipeline("token-classification", model=self.model_name, aggregation_strategy="simple")
        except Exception:
            self.ner = None
        
        # Initialize certification extractor
        self.cert_extractor = ImprovedCertificationExtractor()

    def _clean_field(self, value):
        """Helper to safely convert field to string"""
        if isinstance(value, list):
            return " ".join(map(str, value)).strip()
        elif isinstance(value, str):
            return value.strip()
        elif value is None:
            return ""
        else:
            return str(value).strip()

    def extract(self, text: str) -> Dict[str, Any]:
        """Extract skills, certifications, projects, and summary from resume text"""
        lower = text.lower()

        # Extract components
        skills_raw = self._extract_skills(lower)
        certs = self.cert_extractor.extract_certifications(text)
        projects_detail = self._extract_projects(text)
        summary = self._extract_summary(text)

        # Normalize and deduplicate skills
        skills = []
        seen = set()
        for s in skills_raw:
            norm = self._canonical_skill(s)
            key = norm.lower()
            if key not in seen:
                seen.add(key)
                skills.append(norm)

        # Optional NER enhancement
        if self.ner:
            entities = self.ner(text)
            if entities and hasattr(entities, '__iter__'):
                orgs = []
                for e in entities:
                    try:
                        if isinstance(e, dict) and e.get("entity_group") in {"ORG", "MISC"}:
                            w = e.get("word") or e.get("entity") or None
                            if w:
                                orgs.append(w)
                    except Exception:
                        continue

        project_titles = [p.get("title") for p in projects_detail]

        return {
            "skills": skills,
            "certifications": certs,
            "projects": project_titles,
            "projects_detail": projects_detail,
            "summary": self._clean_field(summary)
        }

    def _extract_skills(self, lower: str) -> List[str]:
        found = []
        for s in DEFAULT_SKILLS:
            if re.search(rf"\b{re.escape(s)}\b", lower):
                found.append(s)

        # Identify additional tech mentions
        tech_candidates = re.findall(r"\b([A-Za-z0-9\+\#\.\-]{2,50})\b", lower)
        for t in tech_candidates:
            if any(k in t for k in ["js", "sql", "aws", "azure", "gcp", "react", "node", "flask", "django", "api", "rest"]):
                found.append(t)

        return [f.strip() for f in found if f and len(f) > 1]

    def _canonical_skill(self, s: str) -> str:
        s0 = str(s).strip()
        sl = s0.lower()
        mappings = {
            'nodejs': 'Node.js', 'node.js': 'Node.js', 'node': 'Node.js',
            'js': 'JavaScript', 'javascript': 'JavaScript',
            'py': 'Python', 'python': 'Python',
            'reactjs': 'React', 'react': 'React', 'react.js': 'React',
            'c++': 'C++', 'c#': 'C#', 'typescript': 'TypeScript',
            'html': 'HTML', 'css': 'CSS',
            'aws': 'AWS', 'gcp': 'GCP', 'azure': 'Azure',
            'tensorflow': 'TensorFlow', 'pytorch': 'PyTorch',
            'mysql': 'MySQL', 'postgresql': 'PostgreSQL', 'mongodb': 'MongoDB'
        }
        key = re.sub(r"[^a-z0-9\+\#]+", '', sl)
        return mappings.get(key, s0.title())

    def _extract_projects(self, text: str) -> List[Dict[str, Any]]:
        projects = []
        lines = [ln.strip() for ln in text.splitlines() if ln.strip()]
        explicit_pat = re.compile(r"(?P<title>[^\(\n\r\-:]{3,120})\s*\((?P<tech>[^\)]+)\)", re.IGNORECASE)

        for ln in lines:
            m = explicit_pat.search(ln)
            if m:
                title = m.group('title').strip(" -:")
                techs = [t.strip() for t in re.split(r"[,;/\\]", m.group('tech')) if t.strip()]
                projects.append({"title": title, "tech_stack": techs})

        for i, ln in enumerate(lines):
            if re.search(r"\bproject\b|\bprojects\b", ln, re.IGNORECASE) and len(ln) < 150:
                parts = re.split(r"[:\-\u2013\u2014]", ln, maxsplit=1)
                title = parts[1].strip() if len(parts) > 1 else (lines[i+1] if i+1 < len(lines) else ln)
                tech_line = ''
                if i + 1 < len(lines) and re.search(r"tech|stack|using|built with|technolog", lines[i+1], re.IGNORECASE):
                    tech_line = lines[i + 1]
                techs = [t.strip() for t in re.split(r"[:,;\-()\/\\]", tech_line) if t.strip() and len(t.strip()) <= 30]
                projects.append({"title": re.sub(r"using.*$", '', title, flags=re.IGNORECASE).strip(), "tech_stack": techs})

        # Deduplicate
        seen, out = set(), []
        for p in projects:
            title = (p.get('title') or '').strip()
            key = re.sub(r"[^a-z0-9]+", '', title.lower())
            if not title or key in seen:
                continue
            seen.add(key)
            techs = [t for t in p.get('tech_stack', []) if t and len(t) > 1]
            out.append({"title": title, "tech_stack": techs})

        return out

    def _extract_summary(self, text: str) -> str:
        """Return the first meaningful paragraph as summary"""
        paras = [p.strip() for p in re.split(r"\n\s*\n", text) if p.strip()]
        return paras[0] if paras else text[:300]

    def extract_from_pdf(self, file_stream) -> Dict[str, Any]:
        """Extract content directly from a PDF file"""
        reader = PdfReader(file_stream)
        text = ""
        for page in reader.pages:
            text += page.extract_text() or ""
        return self.extract(text)

    def generate_questions(self, extracted: Dict[str, Any]) -> Dict[str, Any]:
        """Generate assessment questions from extracted data"""
        try:
            generator = QuestionGenerator()
            payload = {
                'skills': extracted.get('skills', []),
                'certifications': extracted.get('certifications', []),
                'projects': extracted.get('projects', []),
                'summary': extracted.get('summary', '')
            }
            return generator.generate(payload)
        except Exception:
            return {"assessments": []}


class ImprovedCertificationExtractor:
    """Enhanced certification extraction with improved accuracy"""
    
    def __init__(self):
        self.cert_providers = [
            "AWS", "Azure", "Microsoft", "Google Cloud", "GCP", "Oracle", "Cisco",
            "Red Hat", "CompTIA", "IBM", "Salesforce", "VMware", "Scrum", "PMI",
            "Coursera", "Udemy", "edX", "LinkedIn Learning", "Pluralsight",
            "SAP", "ITIL", "ISACA", "ISC2", "EC-Council", "GIAC", "Offensive Security",
            "Cambridge", "TOEFL", "IELTS", "PMP", "PRINCE2", "Six Sigma"
        ]
        
        self.cert_keywords = [
            "certified", "certification", "certificate", "credential", "accredited",
            "licensed", "qualified", "professional", "associate", "expert",
            "specialist", "practitioner", "foundation", "advanced", "master"
        ]
        
        self.known_acronyms = {
            "AWS SAA", "AWS DVA", "AWS SOA", "AWS SAP", "AWS DOP",
            "CCNA", "CCNP", "CCIE", "RHCSA", "RHCE",
            "CompTIA A+", "CompTIA Network+", "CompTIA Security+",
            "CISSP", "CISM", "CISA", "CEH", "OSCP", "GIAC",
            "PMP", "CAPM", "CSM", "CSPO", "PSM",
            "CKA", "CKAD", "CKS",
            "AZ-900", "AZ-104", "AZ-204", "AZ-400", "AZ-500",
            "GCP ACE", "GCP PCA", "GCP PDE",
            "OCA", "OCP", "OCM"
        }
        
        self.cert_patterns = [
            r"(?:AWS\s+)?Certified\s+[\w\s]+-\s*(?:Associate|Professional|Specialty)",
            r"(?:Microsoft\s+)?Azure\s+[\w\s]+(?:\([\w-]+\))?",
            r"Google\s+Cloud\s+(?:Professional|Associate)\s+[\w\s]+",
            r"CompTIA\s+[\w\+\-]+",
            r"Cisco\s+Certified\s+[\w\s]+(?:\([A-Z]+\))?",
            r"Red\s+Hat\s+Certified\s+[\w\s]+(?:\([A-Z]+\))?",
            r"(?:\w+\s+)?Certified\s+[\w\s]{5,60}(?:Associate|Professional|Expert|Specialist)?",
            r"(?:Coursera|Udemy|edX|LinkedIn Learning)\s+[\w\s]{5,80}(?:Course|Specialization|Certificate)?",
            r"[\w\s]{5,60}\s+Professional\s*(?:\([A-Z]{2,6}\))?",
            r"(?:Microsoft\s+)?[A-Z]{2,4}-\d{3,4}:\s*[\w\s]+",
            r"Certified\s+Scrum\s+(?:Master|Product Owner|Developer)\s*\((?:CSM|CSPO|CSD)\)?",
        ]
    
    def extract_certifications(self, text: str) -> List[str]:
        certifications = []
        seen = set()
        # Strategies
        certifications.extend(self._extract_from_section(text))
        certifications.extend(self._extract_by_patterns(text))
        certifications.extend(self._extract_by_providers(text))
        certifications.extend(self._extract_known_acronyms(text))
        
        # Deduplicate and clean
        clean_certs = []
        for cert in certifications:
            normalized = self._normalize_cert(cert)
            if normalized and self._is_valid_cert(normalized):
                key = normalized.lower()
                if key not in seen and len(key) > 3:
                    seen.add(key)
                    clean_certs.append(normalized)
        
        return clean_certs
    
    def _extract_from_section(self, text: str) -> List[str]:
        certs = []
        section_pattern = r"(?:CERTIFICATIONS?|CREDENTIALS?|LICENSES?|QUALIFICATIONS?)[\s:]*\n((?:.*\n){1,20})"
        match = re.search(section_pattern, text, re.IGNORECASE | re.MULTILINE)
        if match:
            section_text = match.group(1)
            lines = [line.strip() for line in section_text.split('\n') if line.strip()]
            for line in lines:
                if any(kw in line.lower() for kw in self.cert_keywords):
                    certs.append(line)
                elif any(provider in line for provider in self.cert_providers):
                    certs.append(line)
        return certs
    
    def _extract_by_patterns(self, text: str) -> List[str]:
        certs = []
        for pattern in self.cert_patterns:
            certs.extend(re.findall(pattern, text, re.IGNORECASE))
        return certs
    
    def _extract_by_providers(self, text: str) -> List[str]:
        certs = []
        lines = text.split('\n')
        for line in lines:
            for provider in self.cert_providers:
                if provider.lower() in line.lower():
                    if any(kw in line.lower() for kw in self.cert_keywords):
                        cert_text = line[:120].strip()
                        if len(cert_text) > 10:
                            certs.append(cert_text)
                        break
        return certs
    
    def _extract_known_acronyms(self, text: str) -> List[str]:
        certs = []
        for acronym in self.known_acronyms:
            if re.search(rf"\b{re.escape(acronym)}\b", text, re.IGNORECASE):
                certs.append(acronym)
        return certs
    
    def _normalize_cert(self, cert: str) -> str:
        cert = re.sub(r'\s+', ' ', cert).strip()
        cert = re.sub(r'^[•\-\*\d+\.\)]+\s*', '', cert)
        cert = cert.rstrip('.,;:')
        cert = re.sub(r'\s*[-–—]?\s*(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|\d{4}).*$', '', cert, flags=re.IGNORECASE)
        cert = re.sub(r'\s*\(\d{4}(?:\s*-\s*\d{4})?\)\s*$', '', cert)
        return cert.strip()
    
    def _is_valid_cert(self, cert: str) -> bool:
        if len(cert) < 5 or len(cert) > 150:
            return False
        has_keyword = any(kw in cert.lower() for kw in self.cert_keywords)
        has_provider = any(provider.lower() in cert.lower() for provider in self.cert_providers)
        if not (has_keyword or has_provider):
            return False
        false_positives = ["experience", "university", "college", "school", "degree",
                           "bachelor", "master", "phd", "education", "graduated"]
        if any(fp in cert.lower() for fp in false_positives):
            if "certified" not in cert.lower() and "certification" not in cert.lower():
                return False
        return True
