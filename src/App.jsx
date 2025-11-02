import Router from './routes/Router.jsx'
import NavBar from './components/NavBar.jsx'
import { CartProvider } from './contexts/CartContext.jsx'
import { CategoriesProvider } from './contexts/CategoriesContext.jsx'

export default function App() {
  return (
    <CartProvider>
      <CategoriesProvider>
        <NavBar />
        <main className="container">
          <Router />
        </main>
      </CategoriesProvider>
    </CartProvider>
  )
}
