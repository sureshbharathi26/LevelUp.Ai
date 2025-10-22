import { useState, useEffect } from 'react'
import { getRecommendations } from '../services/recommendationApi.js'
import Loader from '../components/Loader.jsx'

const cardStyle = {
  background: '#262d47',
  color: '#f9fafb',
  padding: '2rem',
  borderRadius: 12,
  marginBottom: 20,
  boxShadow: '0 4px 16px #19204099'
}

const inputStyle = {
  background: '#323b5e',
  color: '#f9fafb',
  border: '1px solid #4e57e7',
  borderRadius: 6,
  padding: '0.7em 1em',
  margin: '8px 0',
  fontSize: 16,
  width: '100%'
}

const buttonStyle = {
  background: '#4e78fa',
  color: '#fff',
  border: 'none',
  borderRadius: 6,
  padding: '0.7em 1.5em',
  fontWeight: 600,
  marginTop: 10,
  marginBottom: 15,
  boxShadow: '0 2px 8px #1930a455',
  cursor: 'pointer'
}

export default function Recommendations({ initialData }) {
  const [skills, setSkills] = useState((initialData?.skills || []).join(', ' ) || 'Python, AWS, React')
  const [results, setResults] = useState('Python:0.4, AWS:0.3, React:0.6')
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)

  const handleGet = async () => {
    setLoading(true); setError(null)
    try {
      const skillsArr = skills.split(',').map(s=>s.trim()).filter(Boolean)
      const scoresObj = results.split(',').reduce((acc, pair) => {
        const [k,v] = pair.split(':').map(x=>x.trim())
        if (k && v) acc[k] = parseFloat(v)
        return acc
      }, {})
      const res = await getRecommendations({
        skills: skillsArr,
        assessment_results: { skills: scoresObj }
      })
      setData(res)
    } catch (e) {
      setError(e.message || 'Failed to fetch')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (initialData) {
      // auto-run
      handleGet()
    }
    // eslint-disable-next-line
  }, [initialData])

  return (
    <div className="container" style={{paddingTop:30}}>
      <div className="card" style={cardStyle}>
        <h2 style={{marginTop:0, color: "#7dc4e4"}}>Recommendations</h2>
        <input style={inputStyle} value={skills} onChange={e=>setSkills(e.target.value)} placeholder="Skills (comma-separated)" />
        <input style={inputStyle} value={results} onChange={e=>setResults(e.target.value)} placeholder="Assessment results (skill:score)" />
        <button style={buttonStyle} onClick={handleGet} disabled={loading}>Get recommendations</button>
        {loading && <Loader />}
        {error && <p style={{color:'#fa2626', marginTop:12}}>{error}</p>}
      </div>

      {data && (
        <div className="card" style={cardStyle}>
          <h3 style={{marginTop:0, color:'#e0bf87'}}>Learning path</h3>
          {data.learning_path.map((lp, idx) => (
            <div key={idx} style={{marginBottom:18}}>
              <p style={{fontWeight:600, color:'#9afc80'}}>{lp.skill} <span style={{fontWeight:400, color:'#b8bdd6'}}>(score {lp.current_score} → goal {lp.goal})</span></p>
              <ul>
                {lp.resources.map((r, i) => (
                  <li key={i} style={{color:'#c3ddfd'}}>{r.title} — {r.type}{r.level ? ` (${r.level})` : ''}</li>
                ))}
              </ul>
              <ul>
                {lp.plan.map((p, i) => <li key={i} style={{color:'#caeaff'}}>{p}</li>)}
              </ul>
            </div>
          ))}
          {data.suggestions?.length > 0 && (
            <>
              <h3 style={{color:'#e09ef4'}}>Suggestions</h3>
              <ul>
                {data.suggestions.map((s, i) => <li key={i} style={{color:'#eef9a5'}}>{s}</li>)}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  )
}
