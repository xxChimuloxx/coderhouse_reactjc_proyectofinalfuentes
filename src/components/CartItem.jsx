import { formatCurrency } from '../utils/currency.js'

export default function CartItem({ item, onRemove }) {
  return (
    <li className="cart-row">
      <img src={item.thumbnail} alt={item.title} />
      <div>
        <strong>{item.title}</strong>
        <div>Cant: {item.qty} × {formatCurrency(item.price)}</div>
      </div>
      <button onClick={onRemove}>Quitar</button>
    </li>
  )
}
