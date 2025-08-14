// For client-side token storage (use with caution)
export const tokenStorage = {
  getAccessToken: (): string | null => {
    if (typeof window === 'undefined') return null
    return sessionStorage.getItem('accessToken')
  },

  setAccessToken: (token: string): void => {
    if (typeof window === 'undefined') return
    sessionStorage.setItem('accessToken', token)
  },

  getRefreshToken: (): string | null => {
    if (typeof window === 'undefined') return null
    return localStorage.getItem('refreshToken')
  },

  setRefreshToken: (token: string): void => {
    if (typeof window === 'undefined') return
    localStorage.setItem('refreshToken', token)
  },

  clearTokens: (): void => {
    if (typeof window === 'undefined') return
    sessionStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
  },
}
