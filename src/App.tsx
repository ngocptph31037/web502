import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from '@/contexts/AuthContext'
import PrivateRoute from '@/routes/PrivateRoute'

import Header from '@/components/Header'
import Login from '@/pages/auth/Login'
import Register from '@/pages/auth/Register'
import ProductList from '@/pages/products/ProductList'
import ProductDetail from '@/pages/products/ProductDetail'
import ProductsAdmin from '@/pages/admin/ProductsAdmin'
import CategoriesAdmin from '@/pages/admin/CategoriesAdmin'

const AuthOnlyRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth()
  if (loading) return <div className="p-5 text-center">Đang tải...</div>
  // Nếu đã đăng nhập, đẩy về trang products
  if (user) return <Navigate to="/products" replace />
  return <>{children}</>
}

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route
        path="/login"
        element={
          <AuthOnlyRoute>
            <Login />
          </AuthOnlyRoute>
        }
      />
      <Route
        path="/register"
        element={
          <AuthOnlyRoute>
            <Register />
          </AuthOnlyRoute>
        }
      />

      {/* Public product pages (nếu muốn bắt buộc login thì bọc bằng <PrivateRoute />) */}
      <Route path="/products" element={<ProductList />} />
      <Route path="/products/:id" element={<ProductDetail />} />

      {/* Admin protected */}
      <Route
        path="/admin/products"
        element={
          <PrivateRoute role="admin">
            <ProductsAdmin />
          </PrivateRoute>
        }
      />
      <Route
        path="/admin/categories"
        element={
          <PrivateRoute role="admin">
            <CategoriesAdmin />
          </PrivateRoute>
        }
      />

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Header />
      <AppRoutes />
    </AuthProvider>
  )
}

export default App
