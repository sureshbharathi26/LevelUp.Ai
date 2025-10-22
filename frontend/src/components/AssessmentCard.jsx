export default function AssessmentCard({ category, description, questions }) {
  return (
    <div className="card">
      <h3 style={{marginTop:0}}>{category}</h3>
      <p className="hint">{description}</p>
      <div>
        {questions.map((q, idx) => (
          <div key={idx} style={{marginBottom:12}}>
            <p><strong>Q{idx+1}:</strong> {q.prompt}</p>
            {q.type === 'mcq' && (
              <ul>
                {q.options?.map((opt, i) => (
                  <li key={i} style={{marginLeft:16}}>{String.fromCharCode(65+i)}. {opt}</li>
                ))}
              </ul>
            )}
            {q.rubric && <p className="hint">Rubric: {q.rubric}</p>}
          </div>
        ))}
      </div>
    </div>
  )
}
