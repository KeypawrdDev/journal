import { useAuthStore } from '../store/auth-store'
import { tokenStorage } from '../utils/token-storage'
import { authAPI } from '../api/auth-api'

export const useAPI = () => {
  const { isAuthenticated } = useAuthStore()

  const apiCall = async (
    url: string,
    options: RequestInit = {}
  ): Promise<Response> => {
    const accessToken = tokenStorage.getAccessToken()
    
    // Add authorization header if token exists
    const headers = {
      'Content-Type': 'application/json',
      ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
      ...options.headers,
    }

    let response = await fetch(url, {
      ...options,
      headers,
    })

    // If token is expired, try to refresh it
    if (response.status === 401 && isAuthenticated) {
      const newToken = await authAPI.refreshToken()
      
      if (newToken) {
        // Retry the request with new token
        headers.Authorization = `Bearer ${newToken}`
        response = await fetch(url, {
          ...options,
          headers,
        })
      }
    }

    return response
  }

  return { apiCall }
}
