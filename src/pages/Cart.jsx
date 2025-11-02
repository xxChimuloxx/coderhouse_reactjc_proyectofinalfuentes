import { Link } from 'react-router-dom'
import { useCart } from '../contexts/CartContext.jsx'
import CartItem from '../components/CartItem.jsx'
import { formatCurrency } from '../utils/currency.js'

function Empty() { return <p>Carrito vacío. <Link to="/">Ver productos</Link></p> }

export default function Cart() {
  const { items, removeItem, clearCart, totalItems, totalPrice } = useCart()
  if (!items.length) return <Empty />

  return (
    <section>
      <h1>Carrito</h1>
      <ul className="cart-list">
        {items.map(it => (
          <CartItem key={it.id} item={it} onRemove={() => removeItem(it.id)} />
        ))}
      </ul>
      <footer className="cart-footer">
        <div>Total items: {totalItems()}</div>
        <div>Total: {formatCurrency(totalPrice())}</div>
        <button onClick={clearCart}>Vaciar</button>
        <Link className="btn" to="/checkout">Finalizar compra</Link>
      </footer>
    </section>
  )
}
