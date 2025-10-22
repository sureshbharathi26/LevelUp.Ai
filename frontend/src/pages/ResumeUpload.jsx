  import { useState } from 'react'
  import { uploadResumeFile } from '../services/resumeApi.js'
  import Loader from '../components/Loader.jsx'
  import SkillTag from '../components/SkillTag.jsx'
  import { useNavigate } from 'react-router-dom'

  export default function ResumeUpload({ onUploaded }) {
    const [file, setFile] = useState(null)
    const [loading, setLoading] = useState(false)
    const [result, setResult] = useState(null)
    const [error, setError] = useState(null)

  const navigate = useNavigate()

  const handleAnalyze = async () => {
    if (!file) return
    setLoading(true); setError(null)
    try {
      const res = await uploadResumeFile(file)
      // Ensure skills are unique on frontend as well
      if (res.skills) res.skills = Array.from(new Set(res.skills))
      setResult(res)
      // persist extraction to sessionStorage so Assessment can pick it up even after refresh
      try { sessionStorage.setItem('lastExtraction', JSON.stringify(res)) } catch(_) {}

      if (onUploaded) onUploaded(res)
      else {
        // if not inside the flow, allow user to proceed to assessment
        // navigate to assessment with parsed payload
        navigate('/assessment', { state: { initialPayload: res } })
      }
    } catch (e) {
      setError(e?.message || 'Failed to analyze')
    } finally {
      setLoading(false)
    }
  }

    return (
      <>
        <style>
          {`
            @keyframes slideIn {
              from { opacity: 0; transform: translateY(20px); }
              to { opacity: 1; transform: translateY(0); }
            }

            @keyframes pulse {
              0% { box-shadow: 0 0 0 0 rgba(42, 82, 152, 0.7); }
              70% { box-shadow: 0 0 0 10px rgba(42, 82, 152, 0); }
              100% { box-shadow: 0 0 0 0 rgba(42, 82, 152, 0); }
            }

            .upload-container {
              min-height: 100vh;
              background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%);
              padding: 40px 0;
              animation: slideIn 0.8s ease-out;
            }

            .card {
              background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%);
              border: 1px solid rgba(42, 82, 152, 0.3);
              border-radius: 15px;
              backdrop-filter: blur(10px);
              box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
              transition: all 0.3s ease;
              animation: slideIn 1s ease-out;
            }

            .card:hover {
              transform: translateY(-5px);
              box-shadow: 0 12px 40px rgba(42, 82, 152, 0.4);
            }

            .card h2, .card h3 {
              color: #e0e7ff;
              font-family: 'Orbitron', sans-serif;
              text-align: center;
              margin-bottom: 20px;
            }

            .file-input {
              display: block;
              width: 100%;
              padding: 10px;
              border: 2px dashed rgba(42, 82, 152, 0.5);
              border-radius: 10px;
              background: rgba(255, 255, 255, 0.05);
              color: #e0e7ff;
              transition: all 0.3s ease;
              text-align: center;
              cursor: pointer;
            }

            .file-input:hover {
              border-color: #2a5298;
              background: rgba(42, 82, 152, 0.1);
            }

            .analyze-btn {
              background: linear-gradient(45deg, #2a5298, #7e8ba3);
              border: none;
              color: white;
              padding: 12px 24px;
              border-radius: 25px;
              font-weight: bold;
              text-transform: uppercase;
              letter-spacing: 1px;
              transition: all 0.3s ease;
              cursor: pointer;
              display: block;
              width: 100%;
              max-width: 200px;
              margin: 20px auto 0;
            }

            .analyze-btn:hover:not(:disabled) {
              transform: scale(1.05);
              box-shadow: 0 0 20px rgba(42, 82, 152, 0.6);
            }

            .analyze-btn:disabled {
              opacity: 0.6;
              cursor: not-allowed;
            }

            .error-msg {
              color: #fca5a5;
              text-align: center;
              font-weight: bold;
              margin-top: 10px;
            }

            .result-section {
              animation: slideIn 1.2s ease-out;
            }

            .result-section p {
              color: #e0e7ff;
              margin-bottom: 10px;
            }

            .result-section strong {
              color: #7e8ba3;
            }

            .skill-tags {
              display: flex;
              flex-wrap: wrap;
              gap: 8px;
              justify-content: center;
            }

            @media (max-width: 768px) {
              .upload-container {
                padding: 20px 0;
              }
              .card {
                margin: 0 15px;
              }
            }
          `}
        </style>
        <div className="upload-container">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-8 col-md-10">
                <div className="card p-4 mb-4">
                  <h2>Upload Resume (PDF)</h2>
                  <input 
                    type="file" 
                    accept="application/pdf" 
                    onChange={e => setFile(e.target.files[0])} 
                    className="file-input"
                  />
                  <button 
                    onClick={handleAnalyze} 
                    disabled={!file || loading} 
                    className="analyze-btn"
                  >
                    Analyze Resume
                  </button>
                  {loading && <div className="text-center mt-3"><Loader /></div>}
                  {error && <p className="error-msg">{error}</p>}
                </div>

                {result && (
                  <div className="card p-4 result-section">
                    <h3>Extraction</h3>
                    <p><strong>Summary:</strong> {result.summary}</p>
                    <p><strong>Skills:</strong></p>
                      <div className="skill-tags">{(result.skills || []).map((s, i) => <SkillTag key={i} label={s} />)}</div>
                    <p style={{marginTop:12}}><strong>Certifications:</strong></p>
                      <div className="skill-tags">{(result.certifications || []).map((c, i) => <SkillTag key={i} label={c} />)}</div>
                    <p style={{marginTop:12}}><strong>Projects:</strong></p>
                      <div className="skill-tags">{(result.projects || []).map((p, i) => <SkillTag key={i} label={p} />)}</div>
                      <div style={{marginTop:12}}>
                        <button className="analyze-btn" onClick={()=>navigate('/assessment', { state: { initialPayload: result } })}>Take Assessment</button>
                      </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </>
    )
  }
