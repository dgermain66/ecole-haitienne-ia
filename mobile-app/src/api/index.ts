// =====================================================================
// API client — École Haïtienne IA Mobile
// =====================================================================
import axios from 'axios'
import { useAuthStore } from '../store/auth'

// ⚠️ En production : remplacez par votre URL de déploiement
// Pour test local : utilisez votre IP (ex: http://192.168.x.x:3000)
export const API_BASE_URL = __DEV__
  ? 'http://10.0.2.2:3000' // Android emulator → host machine
  : 'https://votre-api.vercel.app'

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
})

// Inject JWT token on every request
api.interceptors.request.use(async (config) => {
  const token = useAuthStore.getState().token
  if (token) {
    config.headers.Cookie = `ehi_session=${token}`
  }
  return config
})

// Auth
export const authApi = {
  login: (email: string, password: string) =>
    api.post('/api/auth/login', { email, password }),
  register: (data: any) =>
    api.post('/api/auth/register', data),
  logout: () => api.post('/api/auth/logout'),
  me: () => api.get('/api/auth/me'),
}

// Curriculum
export const curriculumApi = {
  list: (level: string, subject: string) =>
    api.get(`/api/curriculum?level=${level}&subject=${subject}`),
}

// AI Tutor
export const aiApi = {
  chat: (teacherCode: string, messages: any[], context?: any) =>
    api.post('/api/ai/tutor', { teacherCode, messages, context }),
  evaluateDissertation: (action: string, data?: any) =>
    api.post('/api/ai/evaluate-dissertation', { action, ...data }),
}

// Exams
export const examApi = {
  list: (level: string) => api.get(`/api/exam/list?level=${level}`),
  start: (examId: string) => api.get(`/api/exam/start?examId=${examId}`),
  submit: (attemptId: string, answers: any[]) =>
    api.post('/api/exam/submit', { attemptId, answers }),
}

// Payment
export const paymentApi = {
  plans: () => api.get('/api/payment/plans'),
  checkout: (planCode: string, providerCode: string, currency: string) =>
    api.post('/api/payment/checkout', { planCode, providerCode, currency }),
  confirm: (paymentId: string, providerTxId: string) =>
    api.post('/api/payment/confirm', { paymentId, providerTxId }),
  subscription: () => api.get('/api/payment/subscription'),
}

// RAG (admin)
export const ragApi = {
  search: (query: string, levelCode?: string, subjectCode?: string) =>
    api.post('/api/rag/search', { query, levelCode, subjectCode }),
}

// Dashboard
export const dashboardApi = {
  student: () => api.get('/api/dashboard'),
  parent: () => api.get('/api/parent/children'),
  teacher: () => api.get('/api/teacher/classes'),
  admin: () => api.get('/api/admin/stats'),
  bulletin: (studentId: string) =>
    api.get(`/api/bulletin?studentId=${studentId}`),
}
