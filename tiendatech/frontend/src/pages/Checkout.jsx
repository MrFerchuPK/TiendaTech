import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function Checkout() {
  const [cart, setCart] = useState([])

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('cart') || '[]')
    setCart(saved)
  }, [])

  const handlePay = async () => {
    try {
      const items = cart.map(c => ({ title: c.title, quantity: 1, unit_price: Number(c.price) }))
      const payer = { email: 'cliente@ejemplo.com' }
      const res = await axios.post(import.meta.env.VITE_API_URL + '/api/payments/create', { items, payer })
      window.location.href = res.data.init_point
    } catch (err) {
      alert('Error creando pago')
    }
  }

  return (
    <div style={{maxWidth:800,margin:'0 auto'}}>
      <h2>Checkout</h2>
      <ul>
        {cart.map((c, i) => <li key={i}>{c.title} — ${c.price}</li>)}
      </ul>
      <button onClick={handlePay} style={{marginTop:12,padding:'10px 14px'}}>Pagar con MercadoPago</button>
    </div>
  )
}
