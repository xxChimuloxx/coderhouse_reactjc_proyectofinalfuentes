import Item from './Item.jsx'
import './itemlist.css'

export default function ItemList({ products }) {
  return (
    <div className="grid">
      {products.map(p => <Item key={p.id} product={p} />)}
    </div>
  )
}
