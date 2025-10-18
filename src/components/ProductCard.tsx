import React from 'react'
import type { Product } from '@/types'
import { Link } from 'react-router-dom'

const ProductCard: React.FC<{product: Product | any}> = ({ product }) => {
  const pid = product._id ?? product.id
  return (
    <div className="card h-100">
      {product.image && (
        <img
          src={product.image}
          className="card-img-top"
          alt={product.name}
          style={{objectFit:'cover', height:180}}
        />
      )}
      <div className="card-body d-flex flex-column">
        <h5 className="card-title text-truncate" title={product.name}>{product.name}</h5>
        <p className="card-text text-muted small flex-grow-1">
          {product.description?.slice(0,80)}{(product.description||'').length>80?'...':''}
        </p>
        <div className="d-flex justify-content-between align-items-center">
          <span className="fw-bold">${product.price}</span>
          <Link to={`/products/${pid}`} className="btn btn-sm btn-primary">Xem</Link>
        </div>
      </div>
    </div>
  )
}
export default ProductCard
