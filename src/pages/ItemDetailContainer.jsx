import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import ItemDetail from '../components/ItemDetail.jsx'
import Loader from '../components/Loader.jsx'
import { getProductById } from '../services/products.js'

export default function ItemDetailContainer() {
  const { itemId } = useParams()
  const [loading, setLoading] = useState(true)
  const [product, setProduct] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false
    setLoading(true)
    getProductById(itemId)
      .then((data) => { if (!ignore) setProduct(data) })
      .catch((e) => { if (!ignore) setError(e.message) })
      .finally(() => { if (!ignore) setLoading(false) })
    return () => { ignore = true }
  }, [itemId])

  if (loading) return <Loader />
  if (error) return <p>Ocurrió un error: {error}</p>
  if (!product) return <p>Producto no encontrado.</p>

  return <ItemDetail product={product} />
}
