import { useState } from 'react'
import ItemCount from './ItemCount.jsx'
import { useCart } from '../contexts/CartContext.jsx'
import { formatCurrency } from '../utils/currency.js'

export default function ItemDetail({ product }) {
  const { addItem } = useCart()
  const [addedQty, setAddedQty] = useState(0)
  const { title, description, price, stock, thumbnail } = product

  const handleAdd = (qty) => {
    setAddedQty(qty)
    addItem(product, qty)
  }

  const out = stock <= 0

  return (
    <article className="detail">
      <img src={thumbnail} alt={title} />
      <div>
        <h2>{title}</h2>
        <p className="price">{formatCurrency(price)}</p>
        <p className="stock">Stock disponible: {stock ?? 0}</p>
        <p>{description}</p>
        {out ? (
          <p className="out">Producto sin stock</p>
        ) : (
          addedQty > 0 ? (
            <p className="ok">Agregado {addedQty} al carrito ✅</p>
          ) : (
            <ItemCount stock={stock} initial={1} onAdd={handleAdd} />
          )
        )}
      </div>
    </article>
  )
}
