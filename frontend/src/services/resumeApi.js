import api from './api.js'

export async function uploadResumeFile(file) {
  const formData = new FormData()
  formData.append('file', file)
  const { data } = await api.post('/resume/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return data
}
