import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import ItemList from '../components/ItemList.jsx'
import Loader from '../components/Loader.jsx'
import { getAllProducts, getProductsByCategory } from '../services/products.js'

export default function ItemListContainer({ greeting = 'Catálogo' }) {
  const { categoryId } = useParams()
  const [loading, setLoading] = useState(true)
  const [products, setProducts] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false
    setLoading(true)
    const fn = categoryId ? getProductsByCategory : getAllProducts
    fn(categoryId)
      .then((data) => { if (!ignore) setProducts(data) })
      .catch((e) => { if (!ignore) setError(e.message) })
      .finally(() => { if (!ignore) setLoading(false) })
    return () => { ignore = true }
  }, [categoryId])

  if (loading) return <Loader />
  if (error) return <p>Ocurrió un error: {error}</p>
  if (!products.length) return <p>No hay productos en esta categoría.</p>

  return (
    <section>
      <section className="hero">
        <h1>{greeting}{categoryId ? ` – ${categoryId}` : ''}</h1>
        <p className="muted">Envíos 24/48h • 12 cuotas • Garantía oficial</p>
      </section>
      <ItemList products={products} />
    </section>
  )
}
