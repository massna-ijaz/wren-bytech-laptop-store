import React from 'react'
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom'
import './App.css'
import { CartProvider } from './CartContext'
import IntroOverlay from './IntroOverlay'
import Home from './Home'
import About from './About'
import Products from './Products'
import Services from './Services'
import FAQ from './FAQ'
import Contact from './Contact'
import Cart from './Cart'
import Footer from './Footer'
import Chatbot from './Chatbot'

function App() {
  return (
    <CartProvider>
      <Router>
        <IntroOverlay />
        <nav className="navbar">
          <div className="nav-brand">Wren byTech</div>
          <div className="nav-links">
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>Home</NavLink>
            <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>About</NavLink>
            <NavLink to="/products" className={({ isActive }) => (isActive ? 'active' : '')}>Products</NavLink>
            <NavLink to="/services" className={({ isActive }) => (isActive ? 'active' : '')}>Services</NavLink>
            <NavLink to="/faq" className={({ isActive }) => (isActive ? 'active' : '')}>FAQ</NavLink>
            <NavLink to="/contact" className={({ isActive }) => (isActive ? 'active' : '')}>Contact</NavLink>
            <NavLink to="/cart" className={({ isActive }) => (isActive ? 'active' : '')}>Cart</NavLink>
          </div>
        </nav>
        <div className="app-container">
          <div className="content-wrap">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/products" element={<Products />} />
              <Route path="/services" element={<Services />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/cart" element={<Cart />} />
            </Routes>
          </div>
          <Footer />
          <Chatbot />
        </div>
      </Router>
    </CartProvider>
  )
}

export default App
