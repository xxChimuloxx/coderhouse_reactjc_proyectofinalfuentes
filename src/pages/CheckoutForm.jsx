import { useState } from 'react'
import { useCart } from '../contexts/CartContext.jsx'
import { createOrder } from '../services/products.js'
import { db } from '../services/firebase.js'
import { writeBatch, doc, getDoc } from 'firebase/firestore'

export default function CheckoutForm() {
  const { items, totalPrice, clearCart } = useCart()
  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const [loading, setLoading] = useState(false)
  const [orderId, setOrderId] = useState(null)
  const [error, setError] = useState(null)

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email) return setError('Completá nombre y email')
    if (!items.length) return setError('El carrito está vacío')
    setError(null)
    setLoading(true)
    try {
      // 1) Verificar y descontar stock (batch atómico)
      const batch = writeBatch(db)
      for (const it of items) {
        const ref = doc(db, 'products', it.id)
        const snap = await getDoc(ref)
        if (!snap.exists()) throw new Error(`Producto no existe: ${it.title}`)
        const currentStock = snap.data().stock ?? 0
        if (currentStock < it.qty) {
          throw new Error(`Stock insuficiente para ${it.title}. Disponible: ${currentStock}, solicitado: ${it.qty}`)
        }
        batch.update(ref, { stock: currentStock - it.qty })
      }
      await batch.commit()

      // 2) Crear orden
      const id = await createOrder({ buyer: form, items, total: totalPrice() })
      setOrderId(id)
      clearCart()
    } catch (err) {
      setError(err.message)
    } finally { setLoading(false) }
  }

  if (orderId) return <p>¡Gracias por tu compra! ID de orden: <strong>{orderId}</strong></p>

  return (
    <section>
      <h1>Checkout</h1>
      <form onSubmit={onSubmit} className="form">
        <input name="name" placeholder="Nombre" value={form.name} onChange={onChange} />
        <input name="email" placeholder="Email" value={form.email} onChange={onChange} />
        <input name="phone" placeholder="Teléfono" value={form.phone} onChange={onChange} />
        <button className="btn" disabled={loading}>{loading ? 'Procesando…' : 'Confirmar compra'}</button>
        {error && <p className="err">{error}</p>}
      </form>
    </section>
  )
}
