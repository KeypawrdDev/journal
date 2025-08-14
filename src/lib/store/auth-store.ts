import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
  id: string
  email: string
  name: string
  avatar?: string
}

interface AuthState {
  // Auth state
  isAuthenticated: boolean
  user: User | null
  accessToken: string | null
  refreshToken: string | null
  
  // User configuration
  userConfig: {
    theme: 'light' | 'dark' | 'system'
    language: string
    notifications: boolean
    autoSave: boolean
  }
  
  // Actions
  login: (user: User, accessToken: string, refreshToken: string) => void
  logout: () => void
  updateUser: (user: Partial<User>) => void
  updateUserConfig: (config: Partial<AuthState['userConfig']>) => void
  setTokens: (accessToken: string, refreshToken: string) => void
  clearTokens: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      // Initial state
      isAuthenticated: false,
      user: null,
      accessToken: null,
      refreshToken: null,
      userConfig: {
        theme: 'system',
        language: 'en',
        notifications: true,
        autoSave: true,
      },

      // Actions
      login: (user, accessToken, refreshToken) =>
        set({
          isAuthenticated: true,
          user,
          accessToken,
          refreshToken,
        }),

      logout: () =>
        set({
          isAuthenticated: false,
          user: null,
          accessToken: null,
          refreshToken: null,
        }),

      updateUser: (userData) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...userData } : null,
        })),

      updateUserConfig: (config) =>
        set((state) => ({
          userConfig: { ...state.userConfig, ...config },
        })),

      setTokens: (accessToken, refreshToken) =>
        set({ accessToken, refreshToken }),

      clearTokens: () =>
        set({ accessToken: null, refreshToken: null }),
    }),
    {
      name: 'auth-storage', // unique name for localStorage key
      partialize: (state) => ({
        user: state.user,
        userConfig: state.userConfig,
        // Don't persist tokens in localStorage for security
        // They should be stored in httpOnly cookies or secure storage
      }),
    }
  )
)
