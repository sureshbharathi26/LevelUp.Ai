import React, { useState } from 'react'

export default function InteractiveAssessment({ assessments, onModuleSubmit }) {
  // track selected answers: { moduleIdx: { qIdx: selectedIndex } }
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState({})

  const handleSelect = (mIdx, qIdx, idx) => {
    setAnswers(prev => ({ ...prev, [mIdx]: { ...(prev[mIdx] || {}), [qIdx]: idx } }))
  }

  const submitModule = (mIdx) => {
    const module = assessments[mIdx]
    const qs = module.questions || []
    const sel = answers[mIdx] || {}
    // validate MCQ answers
    let mcqCount = 0, correct = 0
    const details = []
    qs.forEach((q, qIdx) => {
      if (q.type === 'mcq') {
        mcqCount += 1
        const selected = typeof sel[qIdx] === 'number' ? sel[qIdx] : null
        const isCorrect = selected !== null && q.answer === selected
        if (isCorrect) correct += 1
        details.push({ qIdx, selected, isCorrect, answer: q.answer })
      } else {
        // short answer - exclude from auto grading; mark as pending
        details.push({ qIdx, selected: sel[qIdx] || null, isCorrect: null, answer: null })
      }
    })

    const score = mcqCount > 0 ? (correct / mcqCount) : null
    setSubmitted(prev => ({ ...prev, [mIdx]: { score, details } }))
    if (onModuleSubmit) onModuleSubmit(module.category, { score, details, totalMcq: mcqCount, correct })
  }

  return (
    <div>
      {assessments.map((m, mIdx) => (
        <div key={mIdx} className="card" style={{marginBottom:12}}>
          <h3 style={{marginTop:0}}>{m.category}</h3>
          <p className="hint">{m.description}</p>
          <div>
            { (m.questions || []).map((q, qIdx) => (
              <div key={qIdx} style={{marginBottom:12}}>
                <p><strong>Q{qIdx+1}:</strong> {q.prompt}</p>
                {q.type === 'mcq' && (
                  <ul style={{listStyle:'none', paddingLeft:0}}>
                    {q.options?.map((opt, i) => (
                      <li key={i} style={{marginLeft:0}}>
                        <label>
                          <input type="radio" name={`m${mIdx}_q${qIdx}`} checked={answers[mIdx]?.[qIdx] === i} onChange={() => handleSelect(mIdx, qIdx, i)} />
                          <span style={{marginLeft:8}}>{String.fromCharCode(65+i)}. {opt}</span>
                        </label>
                      </li>
                    ))}
                  </ul>
                )}
                {q.type === 'short' && (
                  <div>
                    <textarea placeholder={q.rubric ? `Rubric: ${q.rubric}` : 'Write your answer...'} rows={3} style={{width:'100%'}} value={answers[mIdx]?.[qIdx] || ''} onChange={e=>handleSelect(mIdx, qIdx, e.target.value)} />
                  </div>
                )}
                {q.rubric && <p className="hint">Rubric: {q.rubric}</p>}
              </div>
            ))}
          </div>
          <div style={{display:'flex', gap:8}}>
            <button onClick={() => submitModule(mIdx)}>Submit {m.category} Module</button>
            {submitted[mIdx] && (
              <div style={{alignSelf:'center'}}>
                {submitted[mIdx].score === null ? (
                  <span>Submitted — no auto-gradable MCQs in this module.</span>
                ) : (
                  <span>Score: {(submitted[mIdx].score*100).toFixed(0)}% ({submitted[mIdx].correct}/{submitted[mIdx].totalMcq})</span>
                )}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
