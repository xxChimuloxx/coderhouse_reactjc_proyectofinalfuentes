// scripts/dedupe-products.mjs
import { writeFileSync } from 'node:fs'
import { initializeApp } from 'firebase/app'
import { getFirestore, collection, getDocs, deleteDoc, doc } from 'firebase/firestore'

// Lee variables del .env.local (usando Node 20+ con --env-file=.env.local)
const app = initializeApp({
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
})
const db = getFirestore(app)

const APPLY = process.argv.includes('--apply')

// Elegí cómo detectar duplicados (title + category por defecto)
function makeKey(p) {
  const t = String(p.title || '').trim().toLowerCase()
  const c = String(p.category || '').trim().toLowerCase()
  return `${t}|${c}`
}

;(async () => {
  console.log('Leyendo colección products...')
  const snap = await getDocs(collection(db, 'products'))
  const all = snap.docs.map(d => ({ id: d.id, ...d.data() }))

  // Backup local
  writeFileSync('backup-products.json', JSON.stringify(all, null, 2))
  console.log(`Backup guardado en backup-products.json (${all.length} docs)`)

  const groups = new Map()
  for (const p of all) {
    const key = makeKey(p)
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key).push(p)
  }

  let toDelete = []
  for (const [key, items] of groups.entries()) {
    if (items.length <= 1) continue
    // criterio simple: conservar el primero y borrar el resto
    // (podés cambiar por: conservar el que tenga mayor stock, o precio más alto, etc.)
    const [keep, ...dups] = items
    console.log(`Duplicados para "${key}": conservo ${keep.id}, borro ${dups.map(d=>d.id).join(', ')}`)
    toDelete.push(...dups)
  }

  if (!toDelete.length) {
    console.log('No se detectaron duplicados con la clave elegida.')
    return
  }

  if (!APPLY) {
    console.log('\nDRY-RUN: no se borra nada. Para aplicar realmente, corré con --apply')
    console.log('Ej.: node --env-file=.env.local scripts/dedupe-products.mjs --apply')
    return
  }

  console.log(`\nBorrando ${toDelete.length} documentos duplicados...`)
  for (const p of toDelete) {
    await deleteDoc(doc(db, 'products', p.id))
    console.log('Deleted', p.id)
  }
  console.log('Limpieza completa.')
})().catch(err => {
  console.error('Error:', err)
  process.exit(1)
})
