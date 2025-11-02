import { initializeApp } from 'firebase/app'
import { getFirestore, collection, doc, setDoc } from 'firebase/firestore'

const app = initializeApp({
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID
})
const db = getFirestore(app)
const productsRef = collection(db, 'products')

function slugify(str) {
  return String(str)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

const products = [
  { title:'Consola Nova X', price:499999, stock:7, category:'consolas', thumbnail:'https://picsum.photos/seed/nova/600/400', description:'4K HDR, 1TB SSD, Wi-Fi 6E.' },
  { title:'Consola Pixel One S', price:379999, stock:10, category:'consolas', thumbnail:'https://picsum.photos/seed/pixelone/600/400', description:'1440p, SSD 512GB, mando háptico.' },
  { title:'Aventura Épica', price:34999, stock:25, category:'juegos', thumbnail:'https://picsum.photos/seed/epic/600/400', description:'Mundo abierto y campaña cooperativa.' },
  { title:'Velocidad Total 9', price:29999, stock:18, category:'juegos', thumbnail:'https://picsum.photos/seed/racing/600/400', description:'Arcade de carreras con multijugador.' },
  { title:'Tácticas de Medianoche', price:31999, stock:15, category:'juegos', thumbnail:'https://picsum.photos/seed/tactics/600/400', description:'Estrategia por turnos con progresión RPG.' },
  { title:'Headset 7.1', price:69999, stock:12, category:'accesorios', thumbnail:'https://picsum.photos/seed/headset/600/400', description:'Audio espacial y mic con cancelación.' },
  { title:'Gamepad Pro Inalámbrico', price:59999, stock:20, category:'accesorios', thumbnail:'https://picsum.photos/seed/gamepad/600/400', description:'Ergonómico, Bluetooth, vibración háptica.' },
  { title:'Base de Carga Doble', price:23999, stock:30, category:'accesorios', thumbnail:'https://picsum.photos/seed/charger/600/400', description:'Dock magnético con corte automático.' },
  { title:'Figura Héroe Retro 12cm', price:25999, stock:40, category:'coleccionables', thumbnail:'https://picsum.photos/seed/collect1/600/400', description:'PVC, edición limitada.' },
  { title:'Poster Neo-Arcadia A2', price:14999, stock:50, category:'coleccionables', thumbnail:'https://picsum.photos/seed/poster/600/400', description:'Arte impresión premium satinado.' },
  { title:'Consola Mini 16-bit', price:189999, stock:9, category:'retro', thumbnail:'https://picsum.photos/seed/mini16/600/400', description:'30 juegos clásicos preinstalados.' },
  { title:'Cartucho Coleccionista', price:27999, stock:25, category:'retro', thumbnail:'https://picsum.photos/seed/cart/600/400', description:'ROM original con caja y manual réplica.' }
]

for (const p of products) {
  const slug = `${slugify(p.category)}-${slugify(p.title)}`
  const ref = doc(productsRef, slug)
  await setDoc(ref, p, { merge: false })
  console.log('✅ Insertado:', slug)
}
console.log('Carga completa sin duplicados.')
