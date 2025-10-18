import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useAuth } from '@/contexts/AuthContext'
import { useNavigate, Link } from 'react-router-dom'

type FormData = { name:string; email:string; password:string }

const schema = yup.object({
  name: yup.string().min(2, 'Tối thiểu 2 ký tự').required('Vui lòng nhập họ tên'),
  email: yup.string().email('Email không hợp lệ').required('Vui lòng nhập email'),
  password: yup.string().min(3, 'Tối thiểu 3 ký tự').required('Vui lòng nhập mật khẩu')
})

const Register: React.FC = () => {
  const { register:registerField, handleSubmit, formState:{errors, isSubmitting} } = useForm<FormData>({
    resolver: yupResolver(schema)
  })
  const { register:registerApi } = useAuth()
  const navigate = useNavigate()
  const [errMsg, setErrMsg] = useState<string | null>(null)

  const onSubmit = async (data: FormData) => {
    setErrMsg(null)
    try {
      await registerApi(data.name, data.email, data.password)
      navigate('/products')
    } catch (e:any) {
      setErrMsg(e?.message || 'Đăng ký thất bại')
    }
  }

  return (
    <div className="container container-narrow">
      <div className="card mt-5">
        <div className="card-body">
          <h3 className="mb-3">Đăng ký</h3>
          {errMsg && <div className="alert alert-danger">{errMsg}</div>}
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-3">
              <label className="form-label">Họ tên</label>
              <input className="form-control" {...registerField('name')} />
              {errors.name && <div className="text-danger small">{errors.name.message}</div>}
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input className="form-control" {...registerField('email')} />
              {errors.email && <div className="text-danger small">{errors.email.message}</div>}
            </div>
            <div className="mb-3">
              <label className="form-label">Mật khẩu</label>
              <input type="password" className="form-control" {...registerField('password')} />
              {errors.password && <div className="text-danger small">{errors.password.message}</div>}
            </div>
            <button className="btn btn-primary" disabled={isSubmitting}>Register</button>
            <Link to="/login" className="btn btn-link">Đăng nhập</Link>
          </form>
        </div>
      </div>
    </div>
  )
}
export default Register
