import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { TOKEN_KEY } from '../services/api'
import { loginAccount, logoutAccount, registerAccount, requestPasswordReset, resetPassword } from '../services/authService'
import { changePassword as changePasswordRequest, getProfile, updateProfile as updateProfileRequest } from '../services/userService'

/* eslint-disable react-refresh/only-export-components */
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem(TOKEN_KEY)))
  const [sessionError, setSessionError] = useState('')

  useEffect(() => {
    let active = true
    const token = localStorage.getItem(TOKEN_KEY)
    if (!token) return undefined

    getProfile()
      .then((profile) => {
        if (active) setUser(profile)
      })
      .catch((error) => {
        localStorage.removeItem(TOKEN_KEY)
        if (active) setSessionError(error.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => { active = false }
  }, [])

  useEffect(() => {
    const clearSession = () => setUser(null)
    window.addEventListener('trackwise:unauthorized', clearSession)
    return () => window.removeEventListener('trackwise:unauthorized', clearSession)
  }, [])

  const register = useCallback(async (values) => {
    const result = await registerAccount(values)
    localStorage.setItem(TOKEN_KEY, result.token)
    setSessionError('')
    setUser(result.user)
    return result.user
  }, [])

  const login = useCallback(async (values) => {
    const result = await loginAccount(values)
    localStorage.setItem(TOKEN_KEY, result.token)
    setSessionError('')
    setUser(result.user)
    return result.user
  }, [])

  const logout = useCallback(async () => {
    try {
      await logoutAccount()
    } finally {
      localStorage.removeItem(TOKEN_KEY)
      setUser(null)
    }
  }, [])

  const updateProfile = useCallback(async (updates) => {
    const updated = await updateProfileRequest(updates)
    setUser(updated)
    return updated
  }, [])

  const changePassword = useCallback(async (values) => {
    await changePasswordRequest(values)
    localStorage.removeItem(TOKEN_KEY)
    setUser(null)
  }, [])

  const value = useMemo(() => ({
    user,
    loading,
    sessionError,
    register,
    login,
    logout,
    updateProfile,
    changePassword,
    requestPasswordReset,
    resetPassword,
  }), [user, loading, sessionError, register, login, logout, updateProfile, changePassword])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}