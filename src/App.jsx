import React from 'react'
import Home from './Pages/Home.jsx'
import TwoSection from './Pages/TwoSection.jsx'
import Products from './Pages/Products.jsx'
import Gyser from './Pages/Gyser.jsx'
import GyserProduct from './Pages/GyserProduct.jsx'
import All from './Pages/All.jsx'
import Cart from './Pages/Cart.jsx'
import Footer from './Pages/Footer.jsx'

const App = () => {
  return (
    <>
      <Home />
      <TwoSection />
      <Products />    
      <Gyser />
      <GyserProduct />
      <All />
      <Cart />
      <Footer />
    </>
  )
}

export default App
