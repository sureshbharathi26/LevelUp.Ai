import React from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Home() {
  return (
    <div className="min-vh-100" style={{background: 'linear-gradient(to bottom, #e3f2fd 0%, #f5f5f5 100%)'}}>
      {/* Hero Section */}
      <section className="py-5" style={{background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 50%, #7e8ba3 100%)'}}>
        <div className="container">
          <div className="row align-items-center py-5">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <h1 className="display-4 fw-bold mb-3 text-white">Level Up Your Career with AI</h1>
              <p className="lead mb-4 text-white opacity-90">
                Transform your student profile into career readiness. Get personalized skill assessments, 
                curated learning paths, and actionable insights powered by artificial intelligence.
              </p>
              <div className="d-flex gap-3">
                <Link to="/flow" className="btn btn-light btn-lg px-4 shadow">
                  Get Started <i className="bi bi-arrow-right ms-2"></i>
                </Link>
                <a href="#about" className="btn btn-outline-light btn-lg px-4">
                  Learn More
                </a>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="card border-0 shadow-lg" style={{background: 'rgba(255, 255, 255, 0.95)'}}>
                <div className="card-body p-4">
                  <div className="d-flex align-items-center mb-3">
                    <div className="rounded-circle p-3 me-3" style={{background: '#e3f2fd'}}>
                      <i className="bi bi-file-earmark-arrow-up fs-3" style={{color: '#1565c0'}}></i>
                    </div>
                    <h5 className="mb-0" style={{color: '#1e3c72'}}>Quick Start</h5>
                  </div>
                  <p className="text-muted mb-0">
                    Upload your resume or connect your coding profiles to receive instant analysis 
                    and personalized recommendations tailored to your goals.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-5" style={{background: '#ffffff'}}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-3" style={{color: '#1e3c72'}}>How LevelUpAI Helps You Succeed</h2>
            <p className="text-muted">Comprehensive tools to accelerate your learning journey</p>
          </div>
          
          <div className="row g-4">
            <div className="col-md-6 col-lg-3">
              <div className="card h-100 border-0 shadow-sm hover-lift" style={{borderLeft: '4px solid #2982dbff',background: '#ca5757ff',boxShadow: '2 10px 9px rgba(0, 0, 0, 0.1)'}}>
                <div className="card-body text-center p-4">
                  <div className="rounded-circle d-inline-flex p-3 mb-3" style={{background: '#e3f2fd'}}>
                    <i className="bi bi-file-earmark-text fs-2" style={{color: '#1565c0'}}></i>
                  </div>
                  <h5 className="fw-bold mb-3" style={{color: '#1e3c72'}}>Resume Analysis</h5>
                  <p className="text-muted mb-0">
                    AI-powered parsing extracts your skills, experience, and certifications 
                    to build your comprehensive profile.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="card h-100 border-0 shadow-sm hover-lift" style={{borderLeft: '4px solid #2196f3',background: '#d3a542ff',boxShadow: '2 10px 9px rgba(0, 0, 0, 0.1)'}}>
                <div className="card-body text-center p-4">
                  <div className="rounded-circle d-inline-flex p-3 mb-3" style={{background: '#e3f2fd'}}>
                    <i className="bi bi-clipboard-check fs-2" style={{color: '#1976d2'}}></i>
                  </div>
                  <h5 className="fw-bold mb-3" style={{color: '#1e3c72'}}>Skill Assessment</h5>
                  <p className="text-muted mb-0">
                    Take targeted assessments based on your profile to identify strengths 
                    and areas for improvement.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="card h-100 border-0 shadow-sm hover-lift" style={{borderLeft: '4px solid #42a5f5',background: '#57a6d1ff',boxShadow: '2 10px 9px rgba(0, 0, 0, 0.1)'}}>
                <div className="card-body text-center p-4">
                  <div className="rounded-circle d-inline-flex p-3 mb-3" style={{background: '#e3f2fd'}}>
                    <i className="bi bi-lightbulb fs-2" style={{color: '#1e88e5'}}></i>
                  </div>
                  <h5 className="fw-bold mb-3" style={{color: '#1e3c72'}}>Smart Recommendations</h5>
                  <p className="text-muted mb-0">
                    Receive curated YouTube courses, practice resources, and project ideas 
                    tailored to your skill gaps.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="card h-100 border-0 shadow-sm hover-lift" style={{borderLeft: '4px solid #64b5f6',background: '#5b96deff',boxShadow: '2 10px 9px rgba(0, 0, 0, 0.1)'}}>
                <div className="card-body text-center p-4">
                  <div className="rounded-circle d-inline-flex p-3 mb-3" style={{background: '#e3f2fd'}}>
                    <i className="bi bi-graph-up-arrow fs-2" style={{color: '#2196f3'}}></i>
                  </div>
                  <h5 className="fw-bold mb-3" style={{color: '#1e3c72'}}>Progress Tracking</h5>
                  <p className="text-muted mb-0">
                    Monitor your coding stats, project counts, and skill development 
                    over time with visual dashboards.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-5" style={{background: 'linear-gradient(to bottom, #bbdefb 0%, #e3f2fd 100%)'}}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-3" style={{color: '#1e3c72'}}>Get Started in 3 Simple Steps</h2>
            <p className="text-muted">Your personalized learning journey begins here</p>
          </div>

          <div className="row align-items-center g-4">
            <div className="col-lg-4">
              <div className="d-flex align-items-start mb-4">
                <div className="text-white rounded-circle d-flex align-items-center justify-content-center fw-bold me-3 shadow" 
                     style={{width: '50px', height: '50px', minWidth: '50px', background: 'linear-gradient(135deg, #1976d2 0%, #2196f3 100%)'}}>
                  1
                </div>
                <div>
                  <h5 className="fw-bold mb-2" style={{color: '#1e3c72'}}>Upload Your Profile</h5>
                  <p className="text-muted mb-0">
                    Submit your resume or connect your LeetCode, GitHub, and other coding profiles 
                    for comprehensive analysis.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="d-flex align-items-start mb-4">
                <div className="text-white rounded-circle d-flex align-items-center justify-content-center fw-bold me-3 shadow" 
                     style={{width: '50px', height: '50px', minWidth: '50px', background: 'linear-gradient(135deg, #1976d2 0%, #2196f3 100%)'}}>
                  2
                </div>
                <div>
                  <h5 className="fw-bold mb-2" style={{color: '#1e3c72'}}>Take Assessments</h5>
                  <p className="text-muted mb-0">
                    Complete AI-generated skill assessments based on your profile to evaluate 
                    your current competency levels.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="d-flex align-items-start mb-4">
                <div className="text-white rounded-circle d-flex align-items-center justify-content-center fw-bold me-3 shadow" 
                     style={{width: '50px', height: '50px', minWidth: '50px', background: 'linear-gradient(135deg, #1976d2 0%, #2196f3 100%)'}}>
                  3
                </div>
                <div>
                  <h5 className="fw-bold mb-2" style={{color: '#1e3c72'}}>Learn & Grow</h5>
                  <p className="text-muted mb-0">
                    Access personalized learning resources, practice problems, and project 
                    recommendations to level up your skills.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-5" style={{background: '#ffffff'}}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-3" style={{color: '#1e3c72'}}>About LevelUpAI</h2>
            <p className="text-muted">Empowering students with AI-driven insights</p>
          </div>

          <div className="row align-items-center g-5 mb-5">
            <div className="col-lg-6">
              <h3 className="fw-bold mb-4" style={{color: '#1e3c72'}}>Our Mission</h3>
              <p className="text-muted mb-4">
                LevelUpAI was created to solve a critical challenge faced by computer science students: 
                understanding where they stand in their learning journey and what steps to take next. 
                Traditional education often leaves students uncertain about their skill gaps and how 
                to prepare for competitive placements.
              </p>
              <p className="text-muted mb-4">
                We leverage artificial intelligence and machine learning to provide personalized, 
                actionable insights that help students identify their strengths, address weaknesses, 
                and build portfolios that stand out to recruiters at top companies like Zoho, Cognizant, 
                JPMorgan, and beyond.
              </p>
              <p className="text-muted mb-0">
                Our platform goes beyond generic advice—every recommendation is tailored to your 
                unique profile, learning style, and career aspirations.
              </p>
            </div>
            <div className="col-lg-6">
              <div className="card border-0 shadow-lg" style={{borderTop: '5px solid #1976d2',background: 'rgba(204, 204, 69, 0.95)'}}>
                <div className="card-body p-4">
                  <h5 className="fw-bold mb-4" style={{color: '#1e3c72'}}>What Makes Us Different</h5>
                  <div className="mb-3">
                    <div className="d-flex align-items-start mb-3">
                      <i className="bi bi-check-circle-fill me-3 fs-5" style={{color: '#2196f3'}}></i>
                      <div>
                        <strong style={{color: '#1e3c72'}}>AI-Powered Personalization</strong>
                        <p className="text-muted mb-0 small">
                          Every assessment and recommendation is generated specifically for your profile
                        </p>
                      </div>
                    </div>
                    <div className="d-flex align-items-start mb-3">
                      <i className="bi bi-check-circle-fill me-3 fs-5" style={{color: '#2196f3'}}></i>
                      <div>
                        <strong style={{color: '#1e3c72'}}>Comprehensive Analysis</strong>
                        <p className="text-muted mb-0 small">
                          We analyze resumes, coding profiles, and skill sets holistically
                        </p>
                      </div>
                    </div>
                    <div className="d-flex align-items-start mb-3">
                      <i className="bi bi-check-circle-fill me-3 fs-5" style={{color: '#2196f3'}}></i>
                      <div>
                        <strong style={{color: '#1e3c72'}}>Actionable Insights</strong>
                        <p className="text-muted mb-0 small">
                          Clear learning paths with curated resources, not just generic advice
                        </p>
                      </div>
                    </div>
                    <div className="d-flex align-items-start">
                      <i className="bi bi-check-circle-fill me-3 fs-5" style={{color: '#2196f3'}}></i>
                      <div>
                        <strong style={{color: '#1e3c72'}}>Industry-Focused</strong>
                        <p className="text-muted mb-0 small">
                          Aligned with real placement requirements and technical interview standards
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Technology Stack */}
          <div className="text-center mb-4 mt-5">
            <h3 className="fw-bold mb-3" style={{color: '#1e3c72'}}>Powered by Advanced AI</h3>
            <p className="text-muted">Built with cutting-edge technologies for accurate analysis</p>
          </div>
          
          <div className="row g-4 mb-5">
            <div className="col-md-6 col-lg-3">
              <div className="card h-100 border-0 shadow-sm text-center p-4" style={{background: '#dc9061ff'}}>
                <i className="bi bi-robot fs-1 mb-3" style={{color: '#1565c0'}}></i>
                <h6 className="fw-bold mb-2" style={{color: '#1e3c72'}}>NLP Models</h6>
                <p className="text-muted small mb-0">
                  Natural language processing for resume parsing and skill extraction
                </p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="card h-100 border-0 shadow-sm text-center p-4" style={{background: '#30a2cfff'}}>
                <i className="bi bi-cpu fs-1 mb-3" style={{color: '#1976d2'}}></i>
                <h6 className="fw-bold mb-2" style={{color: '#1e3c72'}}>Machine Learning</h6>
                <p className="text-muted small mb-0">
                  Intelligent recommendation algorithms based on your profile
                </p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="card h-100 border-0 shadow-sm text-center p-4" style={{background: '#be9fcfff'}}>
                <i className="bi bi-bezier2 fs-1 mb-3" style={{color: '#1e88e5'}}></i>
                <h6 className="fw-bold mb-2" style={{color: '#1e3c72'}}>Generative AI</h6>
                <p className="text-muted small mb-0">
                  Dynamic assessment and content generation with Gemini API
                </p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="card h-100 border-0 shadow-sm text-center p-4" style={{background: '#f3a1a8ff'}}>
                <i className="bi bi-code-slash fs-1 mb-3" style={{color: '#2196f3'}}></i>
                <h6 className="fw-bold mb-2" style={{color: '#1e3c72'}}>React + Flask</h6>
                <p className="text-muted small mb-0">
                  Modern full-stack architecture for seamless user experience
                </p>
              </div>
            </div>
          </div>

          {/* Vision */}
          <div className="row justify-content-center mt-5">
            <div className="col-lg-10">
              <div className="card border-0 shadow-lg" style={{borderTop: '5px solid #1976d2' , background : 'rgba(255, 255, 255, 0.95)'}}>
                <div className="card-body p-5">
                  <h3 className="fw-bold mb-4 text-center" style={{color: '#1e3c72'}}>Our Vision</h3>
                  <p className="text-muted text-center mb-4">
                    We envision a future where every student has access to personalized career guidance, 
                    eliminating the uncertainty and stress that comes with placement preparation. 
                    LevelUpAI aims to democratize career readiness by providing enterprise-grade 
                    assessment tools to students for free.
                  </p>
                  <div className="row g-4 mt-3">
                    <div className="col-md-4 text-center">
                      <div className="rounded-circle d-inline-flex p-4 mb-3" style={{background: '#e3f2fd'}}>
                        <i className="bi bi-people fs-3" style={{color: '#1565c0'}}></i>
                      </div>
                      <h6 className="fw-bold" style={{color: '#1e3c72'}}>Student-Centric</h6>
                      <p className="text-muted small">
                        Designed by students, for students
                      </p>
                    </div>
                    <div className="col-md-4 text-center">
                      <div className="rounded-circle d-inline-flex p-4 mb-3" style={{background: '#e3f2fd'}}>
                        <i className="bi bi-globe fs-3" style={{color: '#1976d2'}}></i>
                      </div>
                      <h6 className="fw-bold" style={{color: '#1e3c72'}}>Accessible</h6>
                      <p className="text-muted small">
                        Free tools for all students
                      </p>
                    </div>
                    <div className="col-md-4 text-center">
                      <div className="rounded-circle d-inline-flex p-4 mb-3" style={{background: '#e3f2fd'}}>
                        <i className="bi bi-rocket fs-3" style={{color: '#1e88e5'}}></i>
                      </div>
                      <h6 className="fw-bold" style={{color: '#1e3c72'}}>Innovation</h6>
                      <p className="text-muted small">
                        Continuously improving with AI
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-5 text-white" style={{background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 50%, #7e8ba3 100%)'}}>
        <div className="container">
          <div className="row text-center g-4">
            <div className="col-md-3 col-6">
              <div className="p-3">
                <h2 className="display-4 fw-bold mb-2">AI</h2>
                <p className="mb-0 opacity-90">Powered Analysis</p>
              </div>
            </div>
            <div className="col-md-3 col-6">
              <div className="p-3">
                <h2 className="display-4 fw-bold mb-2">100%</h2>
                <p className="mb-0 opacity-90">Personalized</p>
              </div>
            </div>
            <div className="col-md-3 col-6">
              <div className="p-3">
                <h2 className="display-4 fw-bold mb-2">24/7</h2>
                <p className="mb-0 opacity-90">Available</p>
              </div>
            </div>
            <div className="col-md-3 col-6">
              <div className="p-3">
                <h2 className="display-4 fw-bold mb-2">Free</h2>
                <p className="mb-0 opacity-90">For Students</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-5" style={{background: '#ffffff'}}>
        <div className="container">
          <div className="card border-0 shadow-lg text-white" 
               style={{background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 50%, #7e8ba3 100%)'}}>
            <div className="card-body p-5 text-center">
              <h2 className="fw-bold mb-3">Ready to Level Up Your Career?</h2>
              <p className="lead mb-4 opacity-90">
                Join students who are transforming their profiles into career opportunities
              </p>
              <Link to="/flow" className="btn btn-light btn-lg px-5 shadow">
                Start Your Journey Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
