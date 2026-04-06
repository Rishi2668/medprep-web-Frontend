import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000',
})

export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`
  } else {
    delete api.defaults.headers.common.Authorization
  }
}

export const signup = (payload) => api.post('/auth/signup', payload)
export const login = (payload) => api.post('/auth/login', payload)
export const loginWithGoogle = (payload) => api.post('/auth/google', payload)
export const getCurrentUser = () => api.get('/auth/me')

export const createPracticeSession = (payload) => api.post('/practice', payload)
export const createExamMark = (payload) => api.post('/exam-marks', payload)
export const getStats = (params) => api.get('/stats', { params })
export const getHeatmap = () => api.get('/heatmap')
export const getAccuracyTrend = (params) => api.get('/accuracy-trend', { params })
export const getExamMarks = (params) => api.get('/exam-marks', { params })
export const getQuestionPeriods = () => api.get('/question-periods')
export const getQuestionTrend = (period = 'month') => api.get('/question-trend', { params: { period } })
export const getProgressTrend = (params) => api.get('/progress-trend', { params })
export const createIncorrectRevision = (payload) => api.post('/incorrect-revisions', payload)
export const getIncorrectRevisions = (params) => api.get('/incorrect-revisions', { params })
export const createWeeklyGoal = (payload) => api.post('/weekly-goals', payload)
export const getCurrentWeeklyGoal = () => api.get('/weekly-goals/current')

