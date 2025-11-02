import { NavLink, Link } from 'react-router-dom'
import CartWidget from './CartWidget.jsx'
import { useCategories } from '../contexts/CategoriesContext.jsx'

export default function NavBar() {
  const { categories, loading, error, refresh } = useCategories()

  return (
    <header className="navbar">
      <Link to="/" className="brand">Mi E-commerce</Link>
      <nav>
        <NavLink to="/" end>Inicio</NavLink>

        {loading && <span style={{opacity:.7}}>Cargando…</span>}
        {error && <span style={{opacity:.7}}>Sin categorías</span>}

        {!loading && !error && categories.map(cat => (
          <NavLink key={cat} to={`/category/${encodeURIComponent(cat)}`}>
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </NavLink>
        ))}

        <button onClick={refresh} title="Actualizar categorías" style={{display: 'none'}}>↻</button>
        <NavLink to="/cart">Carrito</NavLink>
      </nav>
      <CartWidget />
    </header>
  )
}
