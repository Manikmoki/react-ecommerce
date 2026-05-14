import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ShopProvider } from './Context/ShopContext'  // ✅ import this
import Layout from './layout/Layout'
import Auth from './Page/Auth/Auth'
import Home from './Page/Home'
import Product from './Page/Product'
import ProductDetails from './Component/ProductDetails'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import Cart from './Page/Cart'
import Wishlist from './Page/WishList'
import Contact from './Page/Contact'
import Checkout from './Page/Checkout'

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token")
  return token ? children : <Navigate to="/auth" />
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/auth" element={<Auth />} />
      <Route path="/*" element={
        <Layout>
          <Routes>
            <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
            <Route path="/contact" element={<ProtectedRoute><Contact /></ProtectedRoute>} />
            <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
            <Route path="/product" element={<ProtectedRoute><Product /></ProtectedRoute>} />
            <Route path="/product/:productId" element={<ProtectedRoute><ProductDetails /></ProtectedRoute>} />
            <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
            <Route path="/wishlist" element={<ProtectedRoute><Wishlist /></ProtectedRoute>} />
            <Route path="*" element={<Navigate to="/auth" />} />
          </Routes>
        </Layout>
      } />
    </Routes>
  )
}

function App() {
  return (
    <ShopProvider>        {/* ✅ wrap everything here */}
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ShopProvider>
  )
}

export default App