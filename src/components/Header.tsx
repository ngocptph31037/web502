import React from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'

const Header: React.FC = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  // Ẩn header ở các trang auth
  const hideOnAuth = pathname.startsWith('/login') || pathname.startsWith('/register')
  if (hideOnAuth) return null

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  // Đóng collapse sau khi click link (hữu ích trên mobile)
  const closeCollapse = () => {
    const el = document.getElementById('mainNav')
    if (!el) return
    if (el.classList.contains('show')) {
      const bsCollapse = (window as any).bootstrap?.Collapse
      if (bsCollapse) {
        new bsCollapse(el, { toggle: true }).hide()
      } else {
        // fallback
        el.classList.remove('show')
      }
    }
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom mb-3">
      <div className="container">
        <Link to="/products" className="navbar-brand fw-bold" onClick={closeCollapse}>
          ASM2 Shop
        </Link>

        {/* Toggle button cho mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-controls="mainNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}
        <div className="collapse navbar-collapse" id="mainNav">
          {/* Trái */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink to="/products" className="nav-link" onClick={closeCollapse}>
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/products" className="nav-link" onClick={closeCollapse}>
                Products
              </NavLink>
            </li>
            {user?.role === 'admin' && (
              <>
                <li className="nav-item">
                  <NavLink to="/admin/products" className="nav-link" onClick={closeCollapse}>
                    Admin Products
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to="/admin/categories" className="nav-link" onClick={closeCollapse}>
                    Admin Categories
                  </NavLink>
                </li>
              </>
            )}
          </ul>

          {/* Phải */}
          <ul className="navbar-nav ms-auto">
            {!user ? (
              <>
                <li className="nav-item">
                  <NavLink to="/login" className="nav-link" onClick={closeCollapse}>
                    Login
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to="/register" className="nav-link" onClick={closeCollapse}>
                    Register
                  </NavLink>
                </li>
              </>
            ) : (
              <li className="nav-item dropdown">
                <button
                  className="nav-link dropdown-toggle btn btn-link"
                  id="userMenu"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  {user.name} ({user.role})
                </button>
                <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="userMenu">
                  <li>
                    <button className="dropdown-item" onClick={handleLogout}>Logout</button>
                  </li>
                </ul>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Header
