import React from 'react'
import Home from './Pages/Home'
import TwoSection from './Pages/TwoSection'
import Products from './Pages/Products'
import Gyser from './Pages/Gyser'
import GyserProduct from './Pages/GyserProduct'
import All from './Pages/All'
import Cart from './Pages/Cart'
import Footer from './Pages/Footer'
const App = () => {
  return (
    <>
      <Home></Home>
    <TwoSection></TwoSection>
      <Products/>    
      <Gyser/>
      <GyserProduct/>
      <All/>
      <Cart/>
      <Footer/>
    </>
  
  )
}

export default App

