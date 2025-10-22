import api from './api.js'

export async function getRecommendations(payload) {
  const { data } = await api.post('/recommendations/get', payload)
  return data
}
