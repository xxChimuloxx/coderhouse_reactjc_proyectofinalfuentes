import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getDistinctCategories } from '../services/products'

const CategoriesContext = createContext(null)

export function CategoriesProvider({ children }) {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchCategories = async () => {
    setLoading(true)
    setError(null)
    try {
      const cached = sessionStorage.getItem('categories_cache_v1')
      if (cached) {
        setCategories(JSON.parse(cached))
        setLoading(false)
        getDistinctCategories().then(list => {
          setCategories(list)
          sessionStorage.setItem('categories_cache_v1', JSON.stringify(list))
        }).catch(() => {})
        return
      }
      const list = await getDistinctCategories()
      setCategories(list)
      sessionStorage.setItem('categories_cache_v1', JSON.stringify(list))
    } catch (e) {
      setError(e.message || 'Error al cargar categorías')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchCategories() }, [])

  const value = useMemo(() => ({ categories, loading, error, refresh: fetchCategories }), [categories, loading, error])
  return <CategoriesContext.Provider value={value}>{children}</CategoriesContext.Provider>
}

export const useCategories = () => useContext(CategoriesContext)
