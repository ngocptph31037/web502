
import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import type { Role } from '@/types'

const PrivateRoute: React.FC<{ children: React.ReactNode; role?: Role }> = ({ children, role }) => {
  const { loading, user } = useAuth()
  if (loading) return <div className="text-center p-5">Đang tải...</div>
  if (!user) return <Navigate to="/login" replace />
  if (role && user.role !== role) return <Navigate to="/" replace />
  return <>{children}</>
}

export default PrivateRoute
