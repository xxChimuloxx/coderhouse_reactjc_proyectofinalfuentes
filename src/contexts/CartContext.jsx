import { createContext, useContext, useMemo, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState([]) // {id, title, price, qty, stock, thumbnail}

  const addItem = (product, qty) => {
    setItems(prev => {
      const i = prev.findIndex(p => p.id === product.id)
      if (i >= 0) {
        const copy = [...prev]
        const newQty = Math.min(copy[i].qty + qty, copy[i].stock)
        copy[i] = { ...copy[i], qty: newQty }
        return copy
      }
      return [...prev, { ...product, qty }]
    })
  }

  const removeItem = (id) => setItems(prev => prev.filter(p => p.id !== id))
  const clearCart = () => setItems([])
  const totalItems = () => items.reduce((acc, p) => acc + p.qty, 0)
  const totalPrice = () => items.reduce((acc, p) => acc + p.qty * p.price, 0)

  const value = useMemo(() => ({ items, addItem, removeItem, clearCart, totalItems, totalPrice }), [items])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
