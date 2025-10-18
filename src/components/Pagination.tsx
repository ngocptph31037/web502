
import React from 'react'

const range = (from:number, to:number) => Array.from({length: to-from+1}, (_,i)=>from+i)

const Pagination: React.FC<{
  page: number; totalPages: number; onChange: (p:number)=>void;
}> = ({ page, totalPages, onChange }) => {
  if (totalPages <= 1) return null
  const pages = range(1, totalPages)
  return (
    <nav aria-label="pagination" className="mt-3">
      <ul className="pagination justify-content-center">
        <li className={`page-item ${page===1?'disabled':''}`}>
          <button className="page-link" onClick={()=>onChange(page-1)}>Prev</button>
        </li>
        {pages.map(p => (
          <li key={p} className={`page-item ${p===page?'active':''}`}>
            <button className="page-link" onClick={()=>onChange(p)}>{p}</button>
          </li>
        ))}
        <li className={`page-item ${page===totalPages?'disabled':''}`}>
          <button className="page-link" onClick={()=>onChange(page+1)}>Next</button>
        </li>
      </ul>
    </nav>
  )
}
export default Pagination
