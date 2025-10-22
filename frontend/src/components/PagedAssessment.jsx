import React, { useState, useMemo } from 'react';

export default function PagedAssessment({ assessments, generatedContent, onModuleSubmit }) {
  const [moduleIdx, setModuleIdx] = useState(0);
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState({});

  const module = assessments[moduleIdx];
  const questions = module.questions || [];

  const answeredCount = useMemo(() => {
    const a = answers[moduleIdx] || {};
    return Object.keys(a).length;
  }, [answers, moduleIdx]);

  // --- Styled Panels ---
  const containerStyle = {
    maxWidth: 1200,
    margin: '36px auto',
    padding: '18px',
    display: 'flex',
    gap: 32,
    minHeight: '80vh',
    justifyContent: 'space-between',
    background: 'radial-gradient(circle at center, #212431 0%, #232747 100%)'
  };

  const leftPanelStyle = {
    width: 600,
    minWidth: 350,
    background: '#242b3c',
    color: '#f9fafb',
    borderRadius: 16,
    padding: '32px 24px',
    boxShadow: '0 4px 24px #1b233355',
    display: 'flex',
    flexDirection: 'column'
  };

  const rightPanelStyle = {
    width: 500,
    minWidth: 260,
    maxHeight: '90vh',
    background: '#222347',
    color: '#e9e9fa',
    borderRadius: 16,
    padding: '32px 28px',
    boxShadow: '0 4px 24px #1a222855',
    display: 'flex',
    flexDirection: 'column',
    overflowY: 'auto'
  };

  const inputStyle = {
    background: '#242d3d',
    color: '#f7fafd',
    border: '1px solid #445ec3',
    borderRadius: 6,
    padding: '0.6em 1em',
    margin: '7px 0',
    fontSize: 17
  };

  // --- Logic ---
  const selectOption = (m, qi, val) => {
    setAnswers(prev => ({ ...prev, [m]: { ...(prev[m] || {}), [qi]: { value: val, saved: false } } }));
  };

  const saveCurrent = () => {
    setAnswers(prev => {
      const mod = prev[moduleIdx] || {};
      const cur = mod[qIdx] || { value: null };
      return { ...prev, [moduleIdx]: { ...mod, [qIdx]: { ...cur, saved: true } } };
    });
  };

  const resetCurrent = () => {
    setAnswers(prev => {
      const mod = { ...(prev[moduleIdx] || {}) };
      delete mod[qIdx];
      return { ...prev, [moduleIdx]: mod };
    });
  };

  const goToQuestion = i => setQIdx(i);
  const nextQuestion = () => setQIdx(i => Math.min(i + 1, questions.length - 1));
  const prevQuestion = () => setQIdx(i => Math.max(i - 1, 0));

  const submitModule = () => {
    const mod = module;
    const qs = questions;
    const modAnswers = answers[moduleIdx] || {};
    let mcqCount = 0,
      correct = 0;
    const details = [];
    qs.forEach((q, idx) => {
      if (q.type === 'mcq') {
        mcqCount += 1;
        const ans = modAnswers[idx]?.value;
        const isCorrect = typeof ans === 'number' && q.answer === ans;
        if (isCorrect) correct += 1;
        details.push({ qIdx: idx, selected: ans, isCorrect, answer: q.answer });
      } else {
        details.push({ qIdx: idx, selected: modAnswers[idx]?.value || null, isCorrect: null, answer: null });
      }
    });
    const score = mcqCount > 0 ? correct / mcqCount : null;
    setSubmitted(prev => ({ ...prev, [moduleIdx]: { score, details, totalMcq: mcqCount, correct } }));
    if (onModuleSubmit) onModuleSubmit(mod.category, { score, details, totalMcq: mcqCount, correct });
  };

  return (
    <div style={containerStyle}>
      <style>
        {`
          .custom-textarea::placeholder {
            color: #a3b1d6 !important;
            opacity: 1;
          }
        `}
      </style>
      {/* Assessment Q&A LEFT */}
      <div style={leftPanelStyle}>
        <div style={{ marginBottom: 20 }}>
          <h3 style={{ textAlign: 'left', color: '#81b1fa', letterSpacing: 1, marginBottom: 0 }}>
            {module.category} Assessment
            <span style={{ fontSize: 16, fontWeight: '400', color: '#b7cee3', marginLeft: 12 }}>
              ({questions.length} Qs)
            </span>
          </h3>
          <div className="d-flex flex-wrap my-2" style={{ gap: 9 }}>
            {questions.map((_, i) => {
              const modAns = answers[moduleIdx] || {};
              const answered = !!modAns[i];
              const saved = modAns[i]?.saved;
              return (
                <button
                  key={i}
                  className={`btn btn-sm ${i === qIdx ? 'btn-primary' : answered ? (saved ? 'btn-success' : 'btn-outline-success') : 'btn-outline-light'}`}
                  onClick={() => goToQuestion(i)}
                  style={{
                    width: 36, height: 36, borderRadius: 18, fontWeight: '600',
                    margin: 2, fontSize: 15
                  }}
                  title={`Question ${i + 1}${saved ? ' (saved)' : answered ? ' (unsaved)' : ''}`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
          <p className="mb-1 small" style={{ color: "#c6d4ff" }}>Answered: {answeredCount}/{questions.length}</p>
          <div className="text-center" style={{ marginBottom: 12 }}>
            <button
              className="btn btn-outline-primary btn-sm me-2"
              onClick={() => { setModuleIdx(mi => Math.max(0, mi - 1)); setQIdx(0); }}
              disabled={moduleIdx === 0}
              style={{ minWidth: 96, marginRight: 6 }}
            >Prev Module</button>
            <button
              className="btn btn-outline-primary btn-sm"
              onClick={() => { setModuleIdx(mi => Math.min(assessments.length - 1, mi + 1)); setQIdx(0); }}
              disabled={moduleIdx === assessments.length - 1}
              style={{ minWidth: 96 }}
            >Next Module</button>
          </div>
        </div>
        <div style={{
          background: '#222944',
          borderRadius: 12,
          margin: '8px 0 0 0',
          minHeight: 264,
          padding: 20,
          boxShadow: '0 2px 16px #1f204033'
        }}>
          <div className="d-flex justify-content-between align-items-start mb-2">
            <h4 style={{ color: '#eccd64', marginBottom: 0 }}>Question {qIdx + 1}</h4>
            <div>
              <button className="btn btn-sm btn-outline-light me-2" onClick={prevQuestion} disabled={qIdx === 0} style={{ fontWeight: 600 }}>Prev</button>
              <button className="btn btn-sm btn-outline-light" onClick={nextQuestion} disabled={qIdx === questions.length - 1} style={{ fontWeight: 600 }}>Next</button>
            </div>
          </div>
          <div style={{ fontWeight: 500, color: '#f3fafb', fontSize: 18, minHeight: 44, marginBottom: 10 }} dangerouslySetInnerHTML={{ __html: questions[qIdx]?.prompt || '' }} />
          {questions[qIdx]?.type === 'mcq' && (
            <div>
              {questions[qIdx].options?.map((opt, oi) => (
                <div className="form-check mb-2" key={oi}>
                  <input
                    className="form-check-input"
                    type="radio"
                    name={`q${qIdx}`}
                    id={`q${qIdx}_opt${oi}`}
                    checked={answers[moduleIdx]?.[qIdx]?.value === oi}
                    onChange={() => selectOption(moduleIdx, qIdx, oi)}
                  />
                  <label className="form-check-label" style={{ marginLeft: 9 }} htmlFor={`q${qIdx}_opt${oi}`}>
                    {opt}
                  </label>
                </div>
              ))}
            </div>
          )}
          {questions[qIdx]?.type === 'short' && (
            <div>
              <textarea
                className="form-control custom-textarea"
                style={inputStyle}
                rows={4}
                value={answers[moduleIdx]?.[qIdx]?.value || ''}
                onChange={e => selectOption(moduleIdx, qIdx, e.target.value)}
                placeholder={questions[qIdx].rubric || 'Write your answer here'}
              />
            </div>
          )}
          <div className="mt-4 d-flex align-items-center">
            <button className="btn btn-primary me-2" style={{ minWidth: 88 }} onClick={saveCurrent}>Save</button>
            <button className="btn btn-outline-light me-2" style={{ minWidth: 88 }} onClick={resetCurrent}>Reset</button>
            <div className="ms-auto">
              <button className="btn btn-success" style={{ minWidth: 120 }} onClick={submitModule}>Submit Module</button>
            </div>
          </div>
          {submitted[moduleIdx] && (
            <div className="mt-3 alert alert-info text-dark" style={{borderRadius:8, background:'#f6f9ff', marginTop:20, padding:12}}>
              Module Score: {submitted[moduleIdx].score === null ? 'N/A' : `${Math.round(submitted[moduleIdx].score * 100)}% (${submitted[moduleIdx].correct}/${submitted[moduleIdx].totalMcq})`}
            </div>
          )}
        </div>
      </div>

      {/* Results/Insights RIGHT */}
      <div style={rightPanelStyle}>
        {generatedContent
          ? generatedContent
          : (
            <div>
              <h2 style={{ color: "#e2ba77", marginTop: 0 }}>Results & Insights</h2>
              <div style={{
                background: '#21223b',
                borderRadius: 12,
                padding: 22,
                marginTop: 14,
                minHeight: 192,
                color: "#d6e2fd",
                fontSize: 17,
                fontWeight: 400,
                boxShadow: '0 2px 18px #0012'
              }}>
                <div>
                  <p style={{marginBottom:8}}>Review your assessment results and find custom learning recommendations, insights, or explanations here once you submit a module!</p>
                  <p style={{ color: "#c2e6a8" }}>Tip: Use this space to display AI-generated analysis, module summaries, or learning paths based on the left panel!</p>
                </div>
              </div>
            </div>
          )
        }
      </div>
    </div>
  );
}
