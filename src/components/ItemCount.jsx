import { useState } from 'react'

export default function ItemCount({ stock, initial = 1, onAdd }) {
  if (stock <= 0) return <p className="out">Sin stock disponible 😔</p>

  const [qty, setQty] = useState(initial)

  const inc = () => setQty(q => Math.min(q + 1, stock))
  const dec = () => setQty(q => Math.max(q - 1, 1))

  const handleAdd = () => {
    if (stock <= 0) return
    onAdd(qty)
  }

  return (
    <div className="counter">
      <button onClick={dec} disabled={qty <= 1}>-</button>
      <span>{qty}</span>
      <button onClick={inc} disabled={qty >= stock}>+</button>
      <button className="btn" onClick={handleAdd} disabled={stock <= 0}>Agregar</button>
    </div>
  )
}
