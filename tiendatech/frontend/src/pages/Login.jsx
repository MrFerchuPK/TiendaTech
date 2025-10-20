import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const nav = useNavigate()

  const handle = async (e) => {
    e.preventDefault()
    try {
      await axios.post(import.meta.env.VITE_API_URL + '/api/auth/login', { email, password }, { withCredentials: true })
      alert('Login OK')
      nav('/')
    } catch (err) {
      alert('Error: ' + err?.response?.data?.error || err.message)
    }
  }

  return (
    <form onSubmit={handle} style={{maxWidth:400,margin:'0 auto'}}>
      <h2>Login</h2>
      <input required value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" type="email" style={{display:'block',width:'100%',padding:8,marginTop:8}} />
      <input required value={password} onChange={e => setPassword(e.target.value)} placeholder="Contraseña" type="password" style={{display:'block',width:'100%',padding:8,marginTop:8}} />
      <button style={{marginTop:12,padding:'8px 12px'}}>Entrar</button>
    </form>
  )
}
