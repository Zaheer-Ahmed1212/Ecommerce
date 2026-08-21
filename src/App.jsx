import { useState } from "react"
import Blogs from "./Blogs"
import Brands from "./Brands"
import Cart from "./Cart"
import Features from "./Features"
import Footer from "./Footer"
import Hero from "./Hero"
import Navbar from "./Navbar"
import Products from "./Product"
import Sale1 from "./Sale1"
import Sale2 from "./Sale2"
import Services from "./Services"


function App() {
   const [show,setShow] = useState(false)
  return (
    <>
      <Navbar show={show} setShow={setShow}/>
        <div className={`${show?"blur-sm" : ""}`}>
 <Hero/>
      <Features/>
      <Services/>
      <Sale1/>
      <Products/>
      <Sale2/>
      <Blogs/>
      <Brands/>
      <Footer/>
        </div>
     
      <Cart show={show} setShow={setShow}/>
      

    </>
  )
}

export default App
