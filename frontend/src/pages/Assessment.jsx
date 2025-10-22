import { useState, useEffect } from 'react'
import { generateAssessment } from '../services/assessmentApi.js'
import Loader from '../components/Loader.jsx'
import PagedAssessment from '../components/PagedAssessment.jsx'
import { useLocation } from 'react-router-dom'

export default function Assessment({ initialPayload, onComplete }) {
  const location = useLocation()
  const statePayload = location.state?.initialPayload

  // Fallback: read from sessionStorage if navigation state isn't set
  let sessionPayload = null
  try {
    sessionPayload = JSON.parse(sessionStorage.getItem('lastExtraction'))
  } catch (_) {
    sessionPayload = null
  }

  const [payload, setPayload] = useState(
    initialPayload || statePayload || sessionPayload || {
      skills: [],
      certifications: [],
      projects: [],
      summary: ''
    }
  )
  const [rawInput, setRawInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [assessments, setAssessments] = useState(null)
  const [error, setError] = useState(null)
  const [assessmentResults, setAssessmentResults] = useState({})

  // Handle manual input parsing (for testing)
  const handleParse = () => {
    const lines = rawInput.split('\n').map(l => l.trim()).filter(Boolean)
    const skills = (lines.find(l => l.toLowerCase().startsWith('skills:')) || '')
      .replace(/skills:/i, '')
      .split(',')
      .map(s => s.trim())
      .filter(Boolean)

    const certs = (lines.find(l => l.toLowerCase().startsWith('certifications:')) || '')
      .replace(/certifications:/i, '')
      .split(',')
      .map(s => s.trim())
      .filter(Boolean)

    const projects = (lines.find(l => l.toLowerCase().startsWith('projects:')) || '')
      .replace(/projects:/i, '')
      .split(',')
      .map(s => s.trim())
      .filter(Boolean)

    const summary =
      lines.find(l => l.toLowerCase().startsWith('summary:'))?.replace(/summary:/i, '').trim() || ''

    setPayload({ skills, certifications: certs, projects, summary })
  }

  // Generate assessment questions from backend
  const handleGenerate = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await generateAssessment(payload)
      setAssessments(res.assessments)
    } catch (e) {
      setError(e.message || 'Failed to generate')
    } finally {
      setLoading(false)
    }
  }

  // Auto-generate when payload is preloaded from resume extraction
  useEffect(() => {
    const hasInit = Boolean(initialPayload || statePayload)
    if (hasInit && !assessments) {
      const t = setTimeout(() => handleGenerate(), 50)
      return () => clearTimeout(t)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Handle quiz module submission
  const handleModuleSubmit = (category, moduleResult) => {
    setAssessmentResults(prev => {
      const next = { ...prev, [category]: moduleResult }

      // Check if all modules are done
      const required = (assessments || []).map(a => a.category)
      const haveAll = required.every(k => next[k])

      if (haveAll) {
        const skillsScore = next['Skills']?.score ?? null
        const payloadResults = { skills: {} }

        if (skillsScore != null) {
          (payload.skills || []).forEach(s => (payloadResults.skills[s] = skillsScore))
        }

        if (onComplete) onComplete(payloadResults)
      }

      return next
    })
  }

  const handlePagedAssessmentSubmit = (category, moduleResult) => {
    handleModuleSubmit(category, moduleResult);
  }

  return (
    <div className="container py-4">
      <div className="card shadow-sm">
        <div className="card-body">
          <h2 className="h3 text-primary fw-bold" style={{ marginTop: 0 }}>
            Generate Assessment
          </h2>

          {(initialPayload || statePayload) ? (
            <>
              <p className="text-muted">Using extracted resume data:</p>
              <p><strong>Summary:</strong> <span className="text-white-50">{payload.summary}</span></p>
              <p><strong>Skills:</strong> <span className="text-white">{(payload.skills || []).join(', ')}</span></p>
              <p><strong>Certifications:</strong> <span className="text-white">{(payload.certifications || []).join(', ')}</span></p>
              <p><strong>Projects:</strong> <span className="text-white">{(payload.projects || []).join(', ')}</span></p>

              <div className="d-flex">
                <button className="btn btn-primary" onClick={() => {
                  setAssessments(null);
                  setAssessmentResults({});
                  setLoading(true);
                  setError(null);
                  handleGenerate();
                }} disabled={loading}>
                  Regenerate Questions
                </button>
              </div>
            </>
          ) : (
            <>
              <p className="hint">
                Paste quick payload lines: Summary:, Skills:, Certifications:, Projects:
              </p>
              <textarea
                rows={8}
                value={rawInput}
                onChange={e => setRawInput(e.target.value)}
                placeholder={`Summary: Software engineer\nSkills: Python, React, AWS\nCertifications: AWS CCP\nProjects: E-commerce platform`}
              />
              <button onClick={handleParse} style={{ marginRight: 8 }}>Parse</button>
              <button onClick={handleGenerate} disabled={loading}>Generate</button>
            </>
          )}

          {loading && <Loader />}
          {error && <p style={{ color: '#fca5a5' }}>{error}</p>}
        </div>
      </div>

      {assessments && (
        <div>
          <h3 className="h4 text-secondary">Your assessment is ready</h3>
          <PagedAssessment assessments={assessments} onModuleSubmit={handlePagedAssessmentSubmit} />
        </div>
      )}
    </div>
  )
}
