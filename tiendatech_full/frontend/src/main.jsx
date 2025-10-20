import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import Products from './pages/Products'
import Checkout from './pages/Checkout'
createRoot(document.getElementById('root')).render(<BrowserRouter><Routes><Route path='/' element={<App/>}><Route index element={<Products/>}/><Route path='checkout' element={<Checkout/>}/></Route></Routes></BrowserRouter>)