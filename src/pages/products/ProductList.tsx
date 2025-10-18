import React, { useEffect, useMemo, useState } from 'react'
import api from '@/api/axios'
import type { Product } from '@/types'
import ProductCard from '@/components/ProductCard'

const PER_PAGE = 8

// Bỏ dấu + lowerCase để so khớp tiếng Việt không dấu
const norm = (s: string) =>
  (s || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

const includesVi = (text: string, keyword: string) =>
  norm(text).includes(norm(keyword))

const ProductList: React.FC = () => {
  const [items, setItems] = useState<Product[]>([])  // danh sách hiển thị
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [q, setQ] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // --- SERVER MODE: gọi json-server với _page/_limit/q ---
  const fetchServer = async (p: number, keyword: string) => {
    const params: any = { _page: p, _limit: PER_PAGE }
    if (keyword.trim()) params.q = keyword.trim() // full-text -> name/title/...
    const res = await api.get<Product[]>('/products', { params })
    const data = Array.isArray(res.data) ? res.data : []
    let totalCount = Number(res.headers?.['x-total-count'] ?? res.headers?.['X-Total-Count'])

    return {
      data,
      totalCount: Number.isFinite(totalCount) ? totalCount : undefined,
    }
  }

  // --- CLIENT MODE (fallback): lấy tất cả -> lọc -> tự phân trang ---
  const fetchClient = async (p: number, keyword: string) => {
    // Lấy tất cả sản phẩm (không _page/_limit) rồi lọc
    const resAll = await api.get<Product[]>('/products')
    const all: any[] = Array.isArray(resAll.data) ? resAll.data : []

    const filtered = keyword.trim()
      ? all.filter((it: any) =>
          includesVi(it.name || '', keyword) ||
          includesVi(it.title || '', keyword) ||
          includesVi(it.description || '', keyword)
        )
      : all

    const totalCount = filtered.length
    const start = (p - 1) * PER_PAGE
    const paged = filtered.slice(start, start + PER_PAGE)

    return { data: paged, totalCount }
  }

  const fetchData = async (p = page, keyword = q) => {
    try {
      setLoading(true); setError(null)

      // 1) Thử SERVER MODE trước
      const sv = await fetchServer(p, keyword)

      // 2) Kiểm tra xem server có thực sự lọc không
      let needClient = false
      if (keyword.trim()) {
        // nếu server trả về đủ 8 sp và không có item nào khớp keyword -> có thể nó IGNORE q
        const anyMatch = sv.data.some((it: any) =>
          includesVi(it.name || '', keyword) ||
          includesVi(it.title || '', keyword) ||
          includesVi(it.description || '', keyword)
        )
        if (!anyMatch) needClient = true
      }

      // 3) Nếu server không trả X-Total-Count -> client tự đếm
      if (!sv.totalCount) needClient = true

      if (!needClient) {
        // Dùng kết quả từ server
        setItems(sv.data)
        setTotalPages(Math.max(1, Math.ceil((sv.totalCount as number) / PER_PAGE)))
      } else {
        // Fallback: lọc & phân trang ở client
        const cl = await fetchClient(p, keyword)
        setItems(cl.data as Product[])
        setTotalPages(Math.max(1, Math.ceil(cl.totalCount / PER_PAGE)))
      }
    } catch (e: any) {
      setError(e?.message || 'Không tải được sản phẩm')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchData(1, '') }, []) // load lần đầu

  const onSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    setPage(1)
    await fetchData(1, q)
  }

  const goPage = async (p: number) => {
    if (p < 1 || p > totalPages) return
    setPage(p)
    await fetchData(p, q)
  }

  const pages = useMemo(() => Array.from({ length: totalPages }, (_, i) => i + 1), [totalPages])

  return (
    <div className="container">
      {/* Form tìm kiếm */}
      <form className="row g-2 mb-3" onSubmit={onSearch}>
        <div className="col-md-6">
          <input
            className="form-control"
            placeholder="Tìm theo tên/tiêu đề (không phân biệt dấu)..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <div className="col-md-2 d-grid">
          <button className="btn btn-primary" disabled={loading}>Tìm kiếm</button>
        </div>
      </form>

      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-3">
        {loading && items.length === 0 && <div className="col-12 text-center py-4">Đang tải...</div>}
        {error && <div className="col-12"><div className="alert alert-danger">{error}</div></div>}
        {!loading && !error && items.length === 0 && <div className="col-12 text-center text-muted py-4">Không có sản phẩm</div>}
        {items.map((p: any) => (
          <div className="col" key={p._id ?? p.id}>
            <ProductCard product={p} />
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <nav aria-label="pagination" className="mt-4">
          <ul className="pagination justify-content-center">
            <li className={`page-item ${page <= 1 ? 'disabled' : ''}`}>
              <button className="page-link" onClick={() => goPage(page - 1)}>Trang trước</button>
            </li>
            {pages.map((p) => (
              <li key={p} className={`page-item ${p === page ? 'active' : ''}`}>
                <button className="page-link" onClick={() => goPage(p)}>{p}</button>
              </li>
            ))}
            <li className={`page-item ${page >= totalPages ? 'disabled' : ''}`}>
              <button className="page-link" onClick={() => goPage(page + 1)}>Trang sau</button>
            </li>
          </ul>
        </nav>
      )}
    </div>
  )
}

export default ProductList
