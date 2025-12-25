import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import AddProduct from "./pages/AddProduct"
import Navbar from "./components/Navbar"

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddProduct />} />
      </Routes>
    </>
  )
}

export default App
