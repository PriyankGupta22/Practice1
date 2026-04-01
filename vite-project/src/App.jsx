import './App.css'
import Navbar from './components/Navbar'
import About from './components/About'
import {ProductList} from './components/ProductList'
import Footer from './components/Footer'
import Cart from './components/Cart'
import { CartProvider } from './context/CartContext'

function App() {
  

  return (
    <CartProvider>
      <div className='overflow-hidden'>
        <Cart />
        <Navbar />
        <About />
        <ProductList />
        <Footer />
      </div>
    </CartProvider>
  )
}

export default App
