import React, { createContext, useContext, useEffect, useState } from 'react'
import api from '@/api/axios'
import type { User, AuthResponse, Role } from '@/types'

type AuthContextType = {
  user: User | null
  token: string | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string) => Promise<void>
  logout: () => void
  hasRole: (role: Role) => boolean
}

const AuthContext = createContext<AuthContextType>({} as any)

export const AuthProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = localStorage.getItem('token')
    const u = localStorage.getItem('user')
    if (t && u) {
      setToken(t)
      try { setUser(JSON.parse(u)) } catch {}
    }
    setLoading(false)
  }, [])

  // --- Helpers ---
  const saveAuth = (t: string, u: User) => {
    localStorage.setItem('token', t)
    localStorage.setItem('user', JSON.stringify(u))
    setToken(t)
    setUser(u)
  }

  const loginViaRealApi = async (email: string, password: string) => {
    const res = await api.post<AuthResponse>('/auth/login', { email, password })
    saveAuth(res.data.token, res.data.user)
  }

  const registerViaRealApi = async (name: string, email: string, password: string) => {
    const res = await api.post<AuthResponse>('/auth/register', { name, email, password })
    saveAuth(res.data.token, res.data.user)
  }

  // Fallback cho json-server (không có /auth/*)
  const loginViaJsonServer = async (email: string, password: string) => {
    // Tìm user theo email
    const res = await api.get<User[]>('/users', { params: { email } })
    const found = res.data?.[0]
    if (!found) throw new Error('Email chưa được đăng ký.')
    // Nếu db.json có password thì kiểm tra, nếu không có thì cho qua
    if (typeof (found as any).password === 'string' && (found as any).password !== password) {
      throw new Error('Mật khẩu không đúng.')
    }
    const tok = `local-${found.id || found._id || 'token'}`
    saveAuth(tok, found)
  }

  const registerViaJsonServer = async (name: string, email: string, password: string) => {
    // Chặn trùng email
    const exist = await api.get<User[]>('/users', { params: { email } })
    if (exist.data && exist.data.length > 0) throw new Error('Email đã tồn tại.')
    // Tạo user mới (role mặc định: user). json-server sẽ tự sinh id
    const body: any = { name, email, role: 'user', password }
    const created = await api.post<User>('/users', body)
    const u = created.data
    const tok = `local-${u.id || (u as any)._id || 'token'}`
    saveAuth(tok, u)
  }

  const login = async (email: string, password: string) => {
    try {
      await loginViaRealApi(email, password)
    } catch (e: any) {
      // Nếu backend không có /auth → fallback json-server
      await loginViaJsonServer(email, password)
    }
  }

  const register = async (name: string, email: string, password: string) => {
    try {
      await registerViaRealApi(name, email, password)
    } catch (e: any) {
      await registerViaJsonServer(name, email, password)
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setToken(null); setUser(null)
  }

  const hasRole = (role: Role) => user?.role === role

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, hasRole }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
