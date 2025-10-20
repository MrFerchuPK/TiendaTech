import React, { useState } from 'react'
import axios from 'axios'

export default function Register() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')

  const handle = async (e) => {
    e.preventDefault()
    try {
      await axios.post(import.meta.env.VITE_API_URL + '/api/auth/register', { email, password, name })
      alert('Registrado OK. Hacé login')
    } catch (err) {
      alert('Error: ' + err?.response?.data?.error || err.message)
    }
  }

  return (
    <form onSubmit={handle} className="max-w-md mx-auto" style={{maxWidth:400}}>
      <h2>Registro</h2>
      <input required value={name} onChange={e => setName(e.target.value)} placeholder="Nombre" style={{display:'block',width:'100%',padding:8,marginTop:8}} />
      <input required value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" type="email" style={{display:'block',width:'100%',padding:8,marginTop:8}} />
      <input required value={password} onChange={e => setPassword(e.target.value)} placeholder="Contraseña" type="password" style={{display:'block',width:'100%',padding:8,marginTop:8}} />
      <button style={{marginTop:12,padding:'8px 12px'}}>Registrarme</button>
    </form>
  )
}
