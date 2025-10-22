import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' }
})

// Example function to get video recommendations
export async function fetchVideoRecommendations({ skills, score }) {
  // Adjust endpoint and data structure as needed for your backend
  const res = await api.post('/recommendations', { skills, score })
  return res.data // Expecting array of { title, url, ... }
}

// Example: You can add other API functions similarly
export async function uploadResumeFile(file) {
  // Use FormData for file uploads
  const formData = new FormData()
  formData.append('file', file)
  const res = await api.post('/resume/upload', formData)
  return res.data
}

export async function generateQuestions({ skills, certifications }) {
  const res = await api.post('/assessment/generate', { skills, certifications })
  return res.data // Expecting array of questions
}

export async function submitAnswers(questions, answers) {
  const res = await api.post('/assessment/submit', { questions, answers })
  return res.data // Expecting { score }
}

// Keep default export for axios instance (optional)
export default api
