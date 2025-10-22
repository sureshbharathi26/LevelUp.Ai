from typing import Dict, List
import logging
import json
import re
from transformers import pipeline, set_seed

_question_gen = None
def get_question_pipeline():
    global _question_gen
    if _question_gen is None:
        # You can change model to a more advanced one if needed
        _question_gen = pipeline("text-generation", model="gpt2")
        set_seed(42)
    return _question_gen


class QuestionGenerator:
    def __init__(self):
        pass

    # -------------------- MAIN GENERATOR --------------------
    def generate(self, payload: Dict) -> Dict:
        """Generate questions for extracted resume data."""
        skills = payload.get("skills", [])
        certs = payload.get("certifications", [])
        projects = payload.get("projects", [])
        summary = payload.get("summary", "")

        skill_qs = self._skill_questions(skills, summary)
        cert_qs = self._cert_questions(certs)
        proj_qs = self._project_questions(projects)

        # Ensure each module has at least one question
        if not skill_qs:
            skill_qs = [{
                "type": "short",
                "prompt": "Describe one of your technical skills and how you applied it in a project.",
                "rubric": "Skill clarity, relevance, and problem-solving depth."
            }]
        if not cert_qs:
            cert_qs = [{
                "type": "short",
                "prompt": "Describe any training or certification you have completed and its impact on your learning.",
                "rubric": "Explain certification purpose, value, and applicability."
            }]
        if not proj_qs:
            proj_qs = [{
                "type": "short",
                "prompt": "Describe a recent project: objective, your role, tech stack, challenges, and outcomes.",
                "rubric": "Clarity, depth, trade-offs, measurable impact."
            }]

        return {
            "assessments": [
                {
                    "category": "Skills",
                    "description": "Questions based on skills extracted from the resume.",
                    "questions": skill_qs,
                },
                {
                    "category": "Certifications",
                    "description": "Questions to validate and deepen certification knowledge.",
                    "questions": cert_qs,
                },
                {
                    "category": "Projects",
                    "description": "Questions to assess hands-on understanding of the projects.",
                    "questions": proj_qs,
                },
            ]
        }

    # -------------------- AI QUESTION GENERATION --------------------
    def _ai_generate_questions(self, topic: str, context: str = "", n: int = 2) -> list:
        """Use Hugging Face transformers to generate unique, technical questions locally."""
        prompt = (
            f"Generate {n} unique, technical assessment questions for the topic '{topic}'. "
            f"Include: 1 MCQ with 4 options (and correct answer index), and 1 short-answer question with a grading rubric. "
            f"Make each question realistic, non-generic, and domain-specific. "
            f"Return JSON list with keys: type ('mcq' or 'short'), prompt, options (for mcq), answer (for mcq), rubric (for short). "
            f"{context}"
        )
        try:
            generator = get_question_pipeline()
            logging.info(f"Generating questions locally for topic: {topic}")
            outputs = generator(prompt, max_new_tokens=128, num_return_sequences=1)
            # Handle None output
            if outputs is None:
                logging.error(f"No output from local generator for topic: {topic}")
                return []
            # Convert to list if possible
            if isinstance(outputs, list):
                out_list = outputs
            elif hasattr(outputs, '__iter__') and not isinstance(outputs, (str, bytes, dict)):
                try:
                    out_list = list(outputs)
                except Exception as e:
                    logging.error(f"Could not convert pipeline output to list for topic {topic}: {e}")
                    return []
            else:
                logging.error(f"Pipeline output for topic {topic} is not iterable: {type(outputs)}")
                return []
            raw = out_list[0] if out_list and len(out_list) > 0 else None
            if raw is None:
                logging.error(f"No output from local generator for topic: {topic}")
                return []
            # If output is a dict with 'generated_text', use that
            if isinstance(raw, dict) and 'generated_text' in raw:
                content = raw['generated_text']
            else:
                content = str(raw)
            if not isinstance(content, str):
                logging.error(f"Output for topic {topic} is not a string: {type(content)}")
                return []
            match = re.search(r"\[.*?\]", content, re.DOTALL)
            if match:
                content = match.group(0)
            try:
                data = json.loads(content)
                if isinstance(data, list):
                    return data
                else:
                    logging.error(f"Unexpected JSON format for {topic}: {data}")
                    return []
            except Exception as e:
                logging.error(f"Failed to parse local JSON for topic {topic}: {e}\nRaw content: {content}")
                return []
        except Exception as e:
            logging.error(f"Local question generation failed for {topic}: {e}")
            return []

    # -------------------- SKILL QUESTIONS --------------------
    def _skill_questions(self, skills: List[str], summary: str) -> List[Dict]:
        """Generate questions based on extracted skills."""
        qs: List[Dict] = []
        if not skills:
            return [
                {
                    "type": "short",
                    "prompt": "Describe one of your technical skills and how you applied it in a project.",
                    "rubric": "Skill clarity, relevance, and problem-solving depth.",
                }
            ]

        MAX_QUESTIONS = 30
        existing_prompts = set()

        # Iterate over all skills and produce templates ordered basic -> intermediate -> advanced
        for s in skills:
            if len(qs) >= MAX_QUESTIONS:
                break
            skill_label = s.strip()
            # Get ordered templates (basic -> advanced)
            templates = self._skill_templates(skill_label)
            for t in templates:
                if len(qs) >= MAX_QUESTIONS:
                    break
                if t.get('prompt') in existing_prompts:
                    continue
                qs.append(t)
                existing_prompts.add(t.get('prompt'))

            # Attempt AI-generated questions for the skill and append if space remains
            if len(qs) < MAX_QUESTIONS:
                try:
                    ai_qs = self._ai_generate_questions(skill_label, context=summary, n=2)
                except Exception:
                    ai_qs = []
                if ai_qs:
                    for aq in ai_qs:
                        if len(qs) >= MAX_QUESTIONS:
                            break
                        prompt_text = aq.get('prompt') if isinstance(aq, dict) else str(aq)
                        if prompt_text in existing_prompts:
                            continue
                        qs.append(aq)
                        existing_prompts.add(prompt_text)

        # Final fallback if still empty (very unlikely)
        if not qs:
            qs.append({
                "type": "short",
                "prompt": "Explain how you would use your skill in a real-world project.",
                "rubric": "Application, relevance, and depth of explanation."
            })

        return qs

    def _skill_templates(self, skill: str) -> List[Dict]:
        """Return a small set of deterministic, relevant questions for a given skill."""
        s = skill.lower()
        templates: List[Dict] = []
        # Programming languages
        if any(tok in s for tok in ("python", "java", "c#", "c++", "c ", "golang", "go", "ruby", "php")):
            templates.append({
                "type": "mcq",
                "prompt": f"Which feature in {skill} helps manage memory automatically?",
                "options": ["Manual free()/delete", "Garbage collection", "Reference counting not supported", "No memory management"],
                "answer": 1,
            })
            templates.append({
                "type": "short",
                "prompt": f"Describe a performance optimization technique you would apply when writing {skill} services.",
                "rubric": "Look for caching, efficient algorithms, concurrency control, and profiling." 
            })
        # Web frameworks / frontend
        if any(tok in s for tok in ("react", "angular", "vue", "svelte")):
            templates.append({
                "type": "mcq",
                "prompt": f"In {skill}, which approach is best for preventing unnecessary re-renders?",
                "options": ["Re-render parent on every change", "Memoization / shouldComponentUpdate / React.memo", "Never update state", "Direct DOM manipulation"],
                "answer": 1,
            })
            templates.append({
                "type": "short",
                "prompt": f"Explain how you would structure a medium-sized {skill} application (routing, state management, component hierarchy).",
                "rubric": "Architecture clarity, state management choice, routing strategy, modularity." 
            })
        # Backend / Node.js / Express
        if any(tok in s for tok in ("node", "express", "nest", "django", "flask", "spring")):
            templates.append({
                "type": "mcq",
                "prompt": f"Which pattern best helps scale {skill} APIs horizontally?",
                "options": ["Single-threaded monolith on one machine", "Stateless services behind a load balancer", "Tight coupling to local disk state", "Long-running stateful processes"],
                "answer": 1,
            })
            templates.append({
                "type": "short",
                "prompt": f"Describe how you'd secure {skill}-based endpoints (authentication, authorization, input validation).",
                "rubric": "Auth method, token storage, input validation, rate limiting." 
            })
        # Databases / DevOps / Others
        if any(tok in s for tok in ("docker", "kubernetes", "sql", "postgres", "mongo", "aws", "azure", "gcp")):
            templates.append({
                "type": "mcq",
                "prompt": f"Which strategy helps maintain zero-downtime deployments for services using {skill}?",
                "options": ["Direct replacement", "Blue/green or canary deployments", "Turn off monitoring", "No backups"],
                "answer": 1,
            })
            templates.append({
                "type": "short",
                "prompt": f"Explain an operational challenge you've solved involving {skill} and how you approached it.",
                "rubric": "Problem identification, steps taken, outcome, monitoring." 
            })
        # Generic fallback template per skill
        if not templates:
            templates.append({
                "type": "short",
                "prompt": f"How have you applied {skill} in a professional or personal project?",
                "rubric": "Clarity, relevance, and problem-solving depth."
            })
        return templates

    # -------------------- CERTIFICATION QUESTIONS --------------------
    def _cert_questions(self, certs: List[str]) -> List[Dict]:
        """Generate certification-based questions."""
        qs: List[Dict] = []
        if not certs:
            return [{
                "type": "short",
                "prompt": "Describe any training or certification you have completed and its impact on your learning.",
                "rubric": "Explain certification purpose, value, and applicability.",
            }]

        MAX_PER_CERT = 10
        existing_prompts = set()

        for c in certs:
            if not c or not isinstance(c, str):
                continue
            cert_label = c.strip()
            # Generate deterministic templates for the certification
            templates = self._cert_templates(cert_label)
            count = 0
            for t in templates:
                if count >= MAX_PER_CERT:
                    break
                prompt = t.get('prompt')
                if prompt in existing_prompts:
                    continue
                qs.append(t)
                existing_prompts.add(prompt)
                count += 1

            # Fill with AI-generated questions if space remains
            if count < MAX_PER_CERT:
                ai_qs = self._ai_generate_questions(cert_label, n=MAX_PER_CERT - count)
                for aq in ai_qs:
                    if count >= MAX_PER_CERT:
                        break
                    p = aq.get('prompt') if isinstance(aq, dict) else str(aq)
                    if p in existing_prompts:
                        continue
                    qs.append(aq)
                    existing_prompts.add(p)
                    count += 1

        # If still empty for some reason, add a generic prompt
        if not qs:
            qs.append({
                "type": "short",
                "prompt": "Describe any training or certification you have completed and its impact on your learning.",
                "rubric": "Explain certification purpose, value, and applicability.",
            })
        return qs

    def _cert_templates(self, cert: str) -> List[Dict]:
        """Return certification-specific templates. Uses cert name directly (e.g., CCNA)."""
        t = cert.strip()
        templates: List[Dict] = []
        # Basic knowledge
        templates.append({
            "type": "mcq",
            "prompt": f"What is the primary purpose of the {t} certification?",
            "options": [
                "To verify general programming skills",
                "To validate networking fundamentals and Cisco technologies",
                "To test UI/UX design skills",
                "To certify database administration only"
            ],
            "answer": 1
        })
        templates.append({
            "type": "short",
            "prompt": f"Summarize the core topics covered by the {t} certification.",
            "rubric": "Look for key topics, technologies, and objectives related to the certification."
        })
        # Intermediate
        templates.append({
            "type": "mcq",
            "prompt": f"Which protocol or technology is most associated with {t} topics?",
            "options": ["HTTP", "BGP/OSPF/EIGRP (routing)", "SQL", "CSS"],
            "answer": 1
        })
        templates.append({
            "type": "short",
            "prompt": f"Describe a practical scenario where knowledge from {t} would be applied.",
            "rubric": "Scenario relevance, steps taken, and outcomes." 
        })
        # Advanced
        templates.append({
            "type": "mcq",
            "prompt": f"Which troubleshooting step aligns with advanced {t} knowledge?",
            "options": [
                "Reboot everything immediately",
                "Check routing tables and interface statuses",
                "Ignore logs",
                "Replace hardware without diagnosis"
            ],
            "answer": 1
        })
        templates.append({
            "type": "short",
            "prompt": f"Explain how you would design a lab or hands-on exercise to teach {t} topics.",
            "rubric": "Learning objectives, practical tasks, assessment criteria." 
        })
        # Fillers to reach up to 10 (if needed)
        for i in range(4):
            templates.append({
                "type": "short",
                "prompt": f"Provide an example command, configuration, or concept from {t} and explain its purpose.",
                "rubric": "Correctness, clarity, and explanation depth."
            })
        return templates

    # -------------------- PROJECT QUESTIONS --------------------
    def _project_questions(self, projects: List[str]) -> List[Dict]:
        """Generate questions to assess understanding of past projects."""
        qs = []
        if not projects:
            qs.append({
                "type": "short",
                "prompt": "Describe a recent project: objective, your role, tech stack, challenges, and outcomes.",
                "rubric": "Clarity, depth, trade-offs, measurable impact.",
            })
            return qs

        for p in projects[:6]:
            qs.append({
                "type": "short",
                "prompt": f"For '{p}', outline its architecture, key decisions, challenges, and improvements.",
                "rubric": "Architecture reasoning, decision-making, challenges faced, improvements.",
            })
            qs.append({
                "type": "mcq",
                "prompt": f"In '{p}', which deployment approach best reduces risk?",
                "options": [
                    "Direct push to production",
                    "Blue/green or canary deployments",
                    "Skipping testing for faster release",
                    "No rollback mechanism",
                ],
                "answer": 1,
            })
        return qs
