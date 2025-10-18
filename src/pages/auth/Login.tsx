import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useAuth } from '@/contexts/AuthContext'
import { useNavigate, Link } from 'react-router-dom'

type FormData = { email:string; password:string }

const schema = yup.object({
  email: yup.string().email('Email không hợp lệ').required('Vui lòng nhập email'),
  password: yup.string().min(3, 'Tối thiểu 3 ký tự').required('Vui lòng nhập mật khẩu')
})

const Login: React.FC = () => {
  const { register, handleSubmit, formState:{errors, isSubmitting} } = useForm<FormData>({
    resolver: yupResolver(schema)
  })
  const { login } = useAuth()
  const navigate = useNavigate()
  const [errMsg, setErrMsg] = useState<string | null>(null)

  const onSubmit = async (data: FormData) => {
    setErrMsg(null)
    try {
      await login(data.email, data.password)
      const stored = JSON.parse(localStorage.getItem('user') || 'null')
      if (stored?.role === 'admin') navigate('/admin/products')
      else navigate('/products')
    } catch (e:any) {
      setErrMsg(e?.message || 'Đăng nhập thất bại')
    }
  }

  return (
    <div className="container container-narrow">
      <div className="card mt-5">
        <div className="card-body">
          <h3 className="mb-3">Đăng nhập</h3>
          {errMsg && <div className="alert alert-danger">{errMsg}</div>}
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input className="form-control" {...register('email')} />
              {errors.email && <div className="text-danger small">{errors.email.message}</div>}
            </div>
            <div className="mb-3">
              <label className="form-label">Mật khẩu</label>
              <input type="password" className="form-control" {...register('password')} />
              {errors.password && <div className="text-danger small">{errors.password.message}</div>}
            </div>
            <button className="btn btn-primary" disabled={isSubmitting}>Đăng nhập</button>
            <Link to="/register" className="btn btn-link">Đăng ký</Link>
          </form>
        </div>
      </div>
    </div>
  )
}
export default Login
