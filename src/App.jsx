
import ItemListContainer from './components/ItemListContainer'
import NavBarContainer from "./components/NavBarContainer"
import { BrowserRouter, Routes, Route } from "react-router"
import ItemDetailContainer from "./components/ItemDetailContainer"
import CartContainer from './components/CartContainer'
import Checkout from './components/Checkout'
import { Toaster } from 'react-hot-toast'
import BusquedaContainer from './components/BusquedaContainer'
import "animate.css"
import Footer from "./components/Footer";
import Slider from './components/Slider'
import ChatBot from './components/chatbot.jsx'

function App() {
  return (
    <BrowserRouter>
      <NavBarContainer />
      <Slider/>

      <Routes>
        <Route path="/" element={<ItemListContainer />} />
        <Route path="/category/:id" element={<ItemListContainer />} />
        <Route path="/detalle/:id" element={<ItemDetailContainer />} />
        <Route path="/cart" element={<CartContainer />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/search/:termino" element={<BusquedaContainer />} />
      </Routes>

      <Toaster />
      <Footer />
      <ChatBot />
    </BrowserRouter>
  )
}

export default App


