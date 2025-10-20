import React from 'react'
import { Link, Outlet } from 'react-router-dom'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-black text-white p-4">
        <div className="container mx-auto flex justify-between">
          <h1 className="text-xl font-bold">TiendaTech</h1>
          <nav className="flex gap-4">
            <Link to="/">Productos</Link>
            <Link to="/register">Registro</Link>
            <Link to="/login">Login</Link>
            <Link to="/checkout">Checkout</Link>
          </nav>
        </div>
      </header>
      <main className="container mx-auto p-6">
        <Outlet />
      </main>
    </div>
  )
}
