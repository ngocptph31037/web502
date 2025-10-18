import React, { useEffect, useState } from 'react'
import api from '@/api/axios'
import type { Category } from '@/types'

type AnyCat = Category & { id?: number; _id?: string }

const CategoriesAdmin: React.FC = () => {
  const [items, setItems] = useState<AnyCat[]>([])
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<AnyCat | null>(null)
  const [form, setForm] = useState<Partial<AnyCat>>({ name:'', description:'' })
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const normArray = <T,>(data: any): T[] => Array.isArray(data) ? data : (data?.items ?? [])

  const load = async () => {
    try {
      setLoading(true); setError(null)
      const res = await api.get('/categories', { params: { _page:1, _limit:200 }})
      setItems(normArray<AnyCat>(res.data))
    } catch (e:any) {
      setError(e?.message || 'Không tải được danh mục')
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => { load() }, [])

  const openAdd = () => { setEditing(null); setForm({ name:'', description:'' }); setModalOpen(true) }
  const openEdit = (c: AnyCat) => { setEditing(c); setForm({ name:c.name, description:c.description }); setModalOpen(true) }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      setError(null)
      if (editing) {
        const id = (editing as any)._id ?? editing.id
        await api.put(`/categories/${id}`, form)
      } else {
        await api.post('/categories', form)
      }
      setModalOpen(false); await load()
    } catch (e:any) {
      setError(e?.message || 'Lưu danh mục thất bại')
    }
  }

  const remove = async (c: AnyCat) => {
    if (!confirm(`Xóa danh mục "${c.name}"?`)) return
    try {
      const id = (c as any)._id ?? c.id
      await api.delete(`/categories/${id}`)
      await load()
    } catch (e:any) {
      setError(e?.message || 'Xóa danh mục thất bại')
    }
  }

  return (
    <div className="container">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Quản lý Danh mục</h3>
        <button className="btn btn-primary" onClick={openAdd}>Thêm danh mục</button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="table-responsive bg-white border rounded">
        <table className="table table-hover mb-0">
          <thead className="table-light">
            <tr>
              <th>Tên</th><th>Mô tả</th><th style={{width:160}}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={3} className="text-center py-4">Đang tải...</td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={3} className="text-center text-muted py-4">Chưa có danh mục</td></tr>
            ) : items.map(c => {
              const key = (c as any)._id ?? c.id
              return (
                <tr key={key}>
                  <td>{c.name}</td>
                  <td className="text-muted">{c.description}</td>
                  <td>
                    <div className="btn-group btn-group-sm">
                      <button className="btn btn-outline-secondary" onClick={()=>openEdit(c)}>Sửa</button>
                      <button className="btn btn-outline-danger" onClick={()=>remove(c)}>Xóa</button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div className="modal d-block" tabIndex={-1} role="dialog" style={{background:'rgba(0,0,0,.3)'}} onClick={()=>setModalOpen(false)}>
          <div className="modal-dialog" onClick={e=>e.stopPropagation()}>
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{editing ? 'Sửa danh mục' : 'Thêm danh mục'}</h5>
                <button className="btn-close" onClick={()=>setModalOpen(false)} />
              </div>
              <form onSubmit={submit}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Tên</label>
                    <input className="form-control" value={form.name ?? ''} onChange={e=>setForm({...form, name:e.target.value})} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Mô tả</label>
                    <textarea className="form-control" rows={3} value={form.description ?? ''} onChange={e=>setForm({...form, description:e.target.value})} />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-light" onClick={()=>setModalOpen(false)}>Hủy</button>
                  <button className="btn btn-primary" type="submit">Lưu</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
export default CategoriesAdmin
