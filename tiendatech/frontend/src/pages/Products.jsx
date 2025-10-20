import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export default function Products() {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])
  const nav = useNavigate()

  useEffect(() => {
    axios.get(import.meta.env.VITE_API_URL + '/api/products').then(r => setProducts(r.data))
  }, [])

  const add = (p) => setCart(prev => [...prev, p])
  const goCheckout = () => {
    localStorage.setItem('cart', JSON.stringify(cart))
    nav('/checkout')
  }

  return (
    <div>
      <h2>Productos</h2>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:12}}>
        {products.map(p => (
          <div key={p.id} style={{padding:12,border:'1px solid #ddd',borderRadius:6}}>
            <h3 style={{fontWeight:700}}>{p.title}</h3>
            <p>${p.price}</p>
            <button onClick={() => add(p)} style={{marginTop:8}}>Agregar</button>
          </div>
        ))}
      </div>
      <div style={{position:'fixed',right:18,bottom:18}}>
        <button onClick={goCheckout} style={{background:'#16a34a',color:'#fff',padding:'10px 16px',borderRadius:6}}>Ir a checkout ({cart.length})</button>
      </div>
    </div>
  )
}
