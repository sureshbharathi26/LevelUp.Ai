import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ResumeUpload from './ResumeUpload.jsx'
import Assessment from './Assessment.jsx'
import Recommendations from './Recommendations.jsx'

// A small orchestrator that runs the sequential flow: Upload -> Assessment -> Score -> Recommendations
export default function SequentialFlow() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [extracted, setExtracted] = useState(null)
  const [assessmentResults, setAssessmentResults] = useState(null)

  // Steps: 0 = upload, 1 = assessment, 2 = recommendations
  const onUploaded = (data) => {
    // data is the parsed resume extraction from the backend
    setExtracted(data)
    setStep(1)
  // automatically navigate to /assessment route for deep-linking and pass the payload
  navigate('/assessment', { state: { initialPayload: data } })
  }

  const onAssessmentComplete = (results) => {
    setAssessmentResults(results)
    setStep(2)
    navigate('/recommendations', { state: { skills: extracted?.skills || [], assessment_results: results } })
  }

  return (
    <div>
      {step === 0 && <ResumeUpload onUploaded={onUploaded} />}
      {step === 1 && <Assessment initialPayload={extracted} onComplete={onAssessmentComplete} />}
      {step === 2 && <Recommendations initialData={{ skills: extracted?.skills || [], assessment_results: assessmentResults }} />}
    </div>
  )
}
