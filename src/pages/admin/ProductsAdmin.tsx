import React, { useEffect, useMemo, useState } from 'react'
import api from '@/api/axios'
import type { Product, Category } from '@/types'

type AnyProd = Product & { id?: number; _id?: string; categoryId?: number | string }
type AnyCat  = Category & { id?: number; _id?: string }

const defaultProduct: Partial<AnyProd> = { name:'', price:0, description:'', image:'', category:'' }

const ProductsAdmin: React.FC = () => {
  const [items, setItems] = useState<AnyProd[]>([])
  const [categories, setCategories] = useState<AnyCat[]>([])
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<AnyProd | null>(null)
  const [form, setForm] = useState<Partial<AnyProd>>(defaultProduct)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const catMap = useMemo(() => {
    const m = new Map<string | number, string>()
    for (const c of categories) {
      const key = (c as any)._id ?? c.id!
      m.set(key, c.name)
    }
    return m
  }, [categories])

  const normArray = <T,>(data: any): T[] => Array.isArray(data) ? data : (data?.items ?? [])

  const load = async () => {
    try {
      setLoading(true); setError(null)
      // json-server style
      const [pRes, cRes] = await Promise.all([
        api.get('/products', { params: { _page: 1, _limit: 200 } }),
        api.get('/categories', { params: { _page: 1, _limit: 200 } }),
      ])
      const ps = normArray<AnyProd>(pRes.data)
      const cs = normArray<AnyCat>(cRes.data)
      setItems(ps)
      setCategories(cs)
    } catch (e: any) {
      setError(e?.message || 'Không tải được dữ liệu')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const openAdd = () => { setEditing(null); setForm(defaultProduct); setModalOpen(true) }

  const openEdit = (p: AnyProd) => {
    // đưa category về id để hiển thị select
    const catId =
      typeof p.category === 'object' && (p.category as any)?._id ? (p.category as any)._id :
      typeof p.category === 'object' && (p.category as any)?.id  ? (p.category as any).id  :
      (p as any).categoryId ?? (typeof p.category === 'string' ? p.category : '')

    setEditing(p)
    setForm({ ...p, category: catId ?? '' })
    setModalOpen(true)
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      setError(null)
      const body: any = { ...form }

      // Chuẩn hoá category -> cả hai kiểu đều hỗ trợ
      if (body.category !== undefined) {
        body.categoryId = body.category         // cho json-server
        // Với backend thật nếu cần: body.category = body.category
      }

      // price thành number
      if (typeof body.price === 'string') body.price = Number(body.price)

      if (editing) {
        const id = (editing as any)._id ?? editing.id
        await api.put(`/products/${id}`, body)
      } else {
        await api.post('/products', body)
      }
      setModalOpen(false)
      await load()
    } catch (e:any) {
      setError(e?.message || 'Lưu sản phẩm thất bại')
    }
  }

  const remove = async (p: AnyProd) => {
    if (!confirm(`Xóa sản phẩm "${p.name}"?`)) return
    try {
      const id = (p as any)._id ?? p.id
      await api.delete(`/products/${id}`)
      await load()
    } catch (e:any) {
      setError(e?.message || 'Xóa sản phẩm thất bại')
    }
  }

  const showCatName = (p: AnyProd) => {
    const cid =
      (p as any).categoryId ??
      (typeof p.category === 'object' ? ((p.category as any)._id ?? (p.category as any).id) : p.category)
    return typeof p.category === 'object'
      ? ((p.category as any).name ?? '')
      : (catMap.get(cid as any) ?? (cid || ''))
  }

  return (
    <div className="container">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Quản lý Sản phẩm</h3>
        <button className="btn btn-primary" onClick={openAdd}>Thêm sản phẩm</button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="table-responsive bg-white border rounded">
        <table className="table table-hover mb-0">
          <thead className="table-light">
            <tr>
              <th>Ảnh</th><th>Tên</th><th>Danh mục</th><th>Giá</th><th style={{width:160}}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={5} className="text-center py-4">Đang tải...</td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={5} className="text-center text-muted py-4">Chưa có sản phẩm</td></tr>
            ) : items.map(p => (
              <tr key={(p as any)._id ?? p.id}>
                <td>{(p as any).image && <img src={(p as any).image} style={{width:60,height:60,objectFit:'cover'}}/>}</td>
                <td>{p.name}</td>
                <td>{showCatName(p)}</td>
                <td>${p.price}</td>
                <td>
                  <div className="btn-group btn-group-sm">
                    <button className="btn btn-outline-secondary" onClick={()=>openEdit(p)}>Sửa</button>
                    <button className="btn btn-outline-danger" onClick={()=>remove(p)}>Xóa</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="modal d-block" tabIndex={-1} role="dialog" style={{background:'rgba(0,0,0,.3)'}} onClick={()=>setModalOpen(false)}>
          <div className="modal-dialog" onClick={e=>e.stopPropagation()}>
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{editing ? 'Sửa sản phẩm' : 'Thêm sản phẩm'}</h5>
                <button className="btn-close" onClick={()=>setModalOpen(false)} />
              </div>
              <form onSubmit={submit}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Tên</label>
                    <input className="form-control" value={form.name ?? ''} onChange={e=>setForm({...form, name:e.target.value})} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Giá</label>
                    <input type="number" className="form-control" value={form.price as any ?? 0} onChange={e=>setForm({...form, price:Number(e.target.value)})} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Danh mục</label>
                    <select className="form-select" value={(form as any).category ?? (form as any).categoryId ?? ''} onChange={e=>setForm({...form, category:e.target.value})}>
                      <option value="">-- Chọn --</option>
                      {categories.map(c => {
                        const cid = (c as any)._id ?? c.id
                        return <option key={cid} value={cid}>{c.name}</option>
                      })}
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Ảnh (URL)</label>
                    <input className="form-control" value={(form as any).image ?? ''} onChange={e=>setForm({...form, image:e.target.value})} />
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
export default ProductsAdmin
