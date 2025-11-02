import { Routes, Route } from 'react-router-dom'
import ItemListContainer from '../pages/ItemListContainer.jsx'
import ItemDetailContainer from '../pages/ItemDetailContainer.jsx'
import Cart from '../pages/Cart.jsx'
import CheckoutForm from '../pages/CheckoutForm.jsx'

export default function Router() {
  return (
    <Routes>
      <Route path="/" element={<ItemListContainer greeting="Catálogo" />} />
      <Route path="/category/:categoryId" element={<ItemListContainer />} />
      <Route path="/item/:itemId" element={<ItemDetailContainer />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<CheckoutForm />} />
      <Route path="*" element={<p>Ruta inexistente. Volvé al catálogo.</p>} />
    </Routes>
  )
}
