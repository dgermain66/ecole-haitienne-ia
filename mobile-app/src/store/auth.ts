import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { authApi } from '../api'

interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: string
  preferredLang: string
}

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  loading: boolean
  error: string | null

  login: (email: string, password: string) => Promise<boolean>
  logout: () => Promise<void>
  loadSession: () => Promise<void>
  clearError: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      loading: false,
      error: null,

      login: async (email, password) => {
        set({ loading: true, error: null })
        try {
          const res = await authApi.login(email, password)
          set({
            user: res.data.user,
            token: res.data.token,
            isAuthenticated: true,
            loading: false,
          })
          return true
        } catch (e: any) {
          set({
            loading: false,
            error: e.response?.data?.error || 'Erreur de connexion',
          })
          return false
        }
      },

      logout: async () => {
        try {
          await authApi.logout()
        } catch {}
        set({ user: null, token: null, isAuthenticated: false })
      },

      loadSession: async () => {
        try {
          const res = await authApi.me()
          if (res.data.user) {
            set({ user: res.data.user, isAuthenticated: true })
          }
        } catch {}
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
)
