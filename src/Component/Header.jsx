import React from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import logo from '../assets/image/logo.png'
import CartImg from '../assets/image/cart.svg'
import WishImg from '../assets/image/wish.svg'
import { useShop } from '../Context/ShopContext'

export default function Header() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const token = localStorage.getItem("token")
  const { cart, wishlist,removeFromCart } = useShop()
  const [showPopup, setShowPopup] = useState(false)

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)
  const wishCount = wishlist.length  // ✅ wishlist count

  const handleLogout = () => {
    localStorage.removeItem("token")
    navigate("/auth")
  }

  // ✅ Cart icon with badge
const CartIcon = () => {
  const [showPopup, setShowPopup] = useState(false)

  const subtotal = cart.reduce((total, item) => {
    const price = parseFloat(item.price.replace('$', ''))
    return total + price * item.quantity
  }, 0)

  return (
    <div className="relative inline-block pb-1" 
      onMouseEnter={() => setShowPopup(true)} 
      onMouseLeave={() => setShowPopup(false)}
    >
      {/* Cart Icon */}
      <Link to="/cart" className="relative inline-block">
        <img className='w-5 mt-3' src={CartImg} />
        {cartCount > 0 && (
          <span className="absolute top-0.5 -right-2 bg-red-500 text-white rounded-full w-[18px] h-[18px] text-[11px] flex items-center justify-center font-bold">
            {cartCount}
          </span>
        )}
      </Link>

      {/* Popup */}
      {showPopup && (
        <div className="absolute right-0 top-8 w-[290px] bg-white shadow-xl border rounded-xl z-50 p-3">
          
          {cart.length === 0 ? (
            <p className="text-center text-sm text-gray-400 py-3">Cart is empty!</p>
          ) : (
            <>
              {/* Items */}
              <div className="max-h-[230px] overflow-y-auto  p-3 flex flex-col gap-3">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 border-b pb-3">
                    
                    {/* Image */}  
                    <img src={item.img} className="w-16 h-16 object-contain rounded-lg bg-gray-100" />
                    
                    {/* Details */}
                    <div className="flex flex-col flex-1">
                      <span className="font-semibold text-sm text-gray-800">{item.name}</span>
                      <span className="text-[#4ecdc4] text-sm font-bold">
                        {item.quantity} x {item.price}
                      </span>
                    </div>

                    {/* Remove Button */}
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-400 hover:text-red-500 text-xl font-bold"
                    >
                      ×
                    </button>

                  </div>
                ))}
              </div>

              {/* Subtotal */}
              <div className="bg-gray-100 rounded-lg py-2 px-3 text-sm font-bold text-center text-gray-700 mt-2">
                Subtotal: <span>${subtotal.toFixed(2)}</span>
              </div>

              {/* Buttons */}
              <div className="flex gap-2 mt-3">
                <Link to="/cart" 
                  className="flex-1 text-center bg-[#4ecdc4] text-white py-2 rounded-full font-bold text-sm !no-underline hover:bg-[#3dbdb4]">
                  View Cart
                </Link>
                <Link to="/checkout" 
                  className="flex-1 text-center bg-[#4ecdc4] text-white py-2 rounded-full font-bold text-sm !no-underline hover:bg-[#3dbdb4]">
                  Checkout
                </Link>
              </div>
            </>
          )}

        </div>
      )}
    </div>
  )
}

  // ✅ Wishlist icon with badge
  const WishIcon = () => (
    <Link to="/wishlist" className="relative inline-block">
   <img className='w-5 mt-1' src={WishImg} />
      {wishCount > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-[18px] h-[18px] text-[11px] flex items-center justify-center font-bold">
          {wishCount}
        </span>
      )}
    </Link>
  )

  return (
    <div>
      {/* Desktop */}
      <div className='fixed top-0 left-0 z-50 w-full bg-white px-40'>
        <nav className='lg:flex justify-between hidden lg:block items-center font-serif font-bold'>

          <Link to="/">
            <img src={logo} className='w-40' />
          </Link>

          {/* Left Side */}
          <ul className='flex gap-3 mt-3 items-center'>
            <Link style={{ color: "#2d1816" }} className='!no-underline text-[#efc32b] hover:scale-90' to="/">Home</Link>
            <Link style={{ color: "#2d1816" }} className='!no-underline text-[#efc32b] hover:scale-90' to="/product">ShopAll</Link>
            <Link style={{ color: "#2d1816" }} className='!no-underline hover:scale-90' to="">About</Link>
            <Link style={{ color: "#2d1816" }} className='!no-underline hover:scale-90' to="/contact">Contact</Link>
          </ul>

          {/* Right Side */}
          <ul className='flex gap-3 mt-3 me-5 items-center'>
            {!token ? (
              <Link style={{ color: "#2d1816" }} className='!no-underline hover:scale-90' to="/auth">LogIn</Link>
            ) : (
              <button style={{ color: "#2d1816" }} onClick={handleLogout} className='hover:scale-90'>Logout</button>
            )}
            <WishIcon />  {/* ✅ wishlist icon */}
            <CartIcon />  {/* ✅ cart icon */}
          </ul>

        </nav>
      </div>

      {/* Mobile toggle */}
      <div className='flex justify-between items-center px-3 shadow block lg:hidden'>
        <Link to="/"><img src={logo} className='w-40' /></Link>
        <button className="lg:hidden block text-lg font-bold flex justify-center border-3 w-6 h-8" onClick={() => setOpen(!open)}>
          {open ? "X" : "="}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <ul className="top-0 left-0 p-3 w-full  border text-sm font-bold items-center flex gap-2 font-serif shadow-lg justify-center lg:hidden block ">
          <Link style={{ color: "#2d1816" }} className='!no-underline text-[#efc32b] hover:scale-90' to="/product">ShopAll</Link>
          <Link style={{ color: "#2d1816" }} className='!no-underline hover:scale-90' to="">About</Link>
          <Link style={{ color: "#2d1816" }} className='!no-underline hover:scale-90' to="/contact">Contact</Link>
          {!token ? (
            <Link style={{ color: "#2d1816" }} className='!no-underline hover:scale-90' to="/auth">LogIn</Link>
          ) : (
            <button style={{ color: "#2d1816" }} onClick={handleLogout} className='hover:scale-90'>Logout</button>
          )}
          <WishIcon />  {/* ✅ wishlist icon mobile */}
          <CartIcon />  {/* ✅ cart icon mobile */}
        </ul>
      )}
    </div>
  )
}