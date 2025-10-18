import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '@/api/axios'
import type { Product } from '@/types'

const ProductDetail: React.FC = () => {
  const { id } = useParams()
  const [product, setProduct] = useState<Product | null>(null)

  const load = async () => {
    if (!id) return
    const res = await api.get<Product>(`/products/${id}`)
    setProduct(res.data)
  }

  useEffect(() => { load() }, [id])

  return (
    <div className="container container-narrow">
      {!product ? (
        <div className="p-5 text-center">Đang tải...</div>
      ) : (
        <div className="card mt-3">
          {(product as any).image && (
            <img
              src={(product as any).image}
              className="card-img-top"
              alt={product.name}
              style={{ maxHeight: 360, objectFit: 'cover' }}
            />
          )}
          <div className="card-body">
            <h3>{product.name}</h3>
            <p className="text-muted">{product.description}</p>
            <div className="h5">Giá: ${product.price}</div>
          </div>
        </div>
      )}
    </div>
  )
}
export default ProductDetail
