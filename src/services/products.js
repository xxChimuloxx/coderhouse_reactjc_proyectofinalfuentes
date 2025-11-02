import { db } from './firebase'
import { collection, getDocs, getDoc, doc, query, where, addDoc, serverTimestamp } from 'firebase/firestore'

const productsRef = collection(db, 'products')
const ordersRef = collection(db, 'orders')

export async function getAllProducts() {
  const snap = await getDocs(productsRef)
  return snap.docs.map(d => ({ id: d.id, ...d.data() }))
}

export async function getProductsByCategory(categoryId) {
  const q = query(productsRef, where('category', '==', categoryId))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() }))
}

export async function getProductById(id) {
  const d = await getDoc(doc(db, 'products', id))
  if (!d.exists()) return null
  return { id: d.id, ...d.data() }
}

export async function getDistinctCategories() {
  const snap = await getDocs(productsRef)
  const set = new Set()
  snap.docs.forEach(d => {
    const data = d.data()
    if (data?.category) set.add(String(data.category))
  })
  return Array.from(set).sort((a, b) => a.localeCompare(b))
}

export async function createOrder({ buyer, items, total }) {
  const payload = {
    buyer,
    items: items.map(({ id, title, price, qty }) => ({ id, title, price, qty })),
    total,
    createdAt: serverTimestamp()
  }
  const { id } = await addDoc(ordersRef, payload)
  return id
}
