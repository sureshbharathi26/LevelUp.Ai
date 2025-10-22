import api from './api.js'

export async function generateAssessment(payload) {
  const { data } = await api.post('/assessment/generate', payload)
  return data
}
