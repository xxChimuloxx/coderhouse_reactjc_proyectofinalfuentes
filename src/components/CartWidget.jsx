import { Link } from 'react-router-dom'
import { useCart } from '../contexts/CartContext.jsx'

export default function CartWidget() {
  const { totalItems } = useCart()
  return (
    <Link to="/cart" className="cartWidget">
      🛒 <span>{totalItems()}</span>
    </Link>
  )
}
