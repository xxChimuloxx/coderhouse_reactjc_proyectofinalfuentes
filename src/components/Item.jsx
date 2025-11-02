import { Link } from 'react-router-dom'
import { formatCurrency } from '../utils/currency.js'

export default function Item({ product }) {
  const { id, title, price, thumbnail, stock } = product
  const out = stock <= 0
  return (
<article className="card">
  <div className="media">
    <img src={thumbnail} alt={title} />
    {out && <span className="badge-out">Sin stock</span>}
  </div>

  <div className="card-body">
  <div className="card-info">
    <h3 className="card-title">{title}</h3>
    <p className="card-price">{formatCurrency(price)}</p>
    <p className="card-stock">Stock: {stock ?? 0}</p>
  </div>

  <Link
    to={`/item/${id}`}
    className="btn btn-detail"
    aria-disabled={out}
    onClick={(e) => { if (out) e.preventDefault() }}
  >
    Ver detalle
  </Link>
</div>

</article>

  )
}
