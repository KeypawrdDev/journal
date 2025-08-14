import { useAuthStore } from '../store/auth-store'
import { tokenStorage } from '../utils/token-storage'

interface LoginCredentials {
  email: string
  password: string
}

interface AuthResponse {
  user: {
    id: string
    email: string
    name: string
    avatar?: string
  }
  accessToken: string
  refreshToken: string
}

export const authAPI = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    })

    if (!response.ok) {
      throw new Error('Login failed')
    }

    const data: AuthResponse = await response.json()
    
    // Store tokens securely
    tokenStorage.setAccessToken(data.accessToken)
    tokenStorage.setRefreshToken(data.refreshToken)
    
    // Update store
    useAuthStore.getState().login(data.user, data.accessToken, data.refreshToken)
    
    return data
  },

  logout: async (): Promise<void> => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${tokenStorage.getAccessToken()}`,
        },
      })
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      // Clear tokens and store state
      tokenStorage.clearTokens()
      useAuthStore.getState().logout()
    }
  },

  refreshToken: async (): Promise<string | null> => {
    const refreshToken = tokenStorage.getRefreshToken()
    if (!refreshToken) return null

    try {
      const response = await fetch('/api/auth/refresh', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ refreshToken }),
      })

      if (!response.ok) {
        throw new Error('Token refresh failed')
      }

      const { accessToken } = await response.json()
      tokenStorage.setAccessToken(accessToken)
      useAuthStore.getState().setTokens(accessToken, refreshToken)
      
      return accessToken
    } catch (error) {
      console.error('Token refresh error:', error)
      useAuthStore.getState().logout()
      return null
    }
  },
}
