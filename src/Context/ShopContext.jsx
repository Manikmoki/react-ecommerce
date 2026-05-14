import { createContext, useContext, useState } from 'react'

const ShopContext = createContext()

export function ShopProvider({ children }) {
  const [cart, setCart] = useState([])
  const [wishlist, setWishlist] = useState([])

  // ✅ Add to cart
  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id)
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  // ✅ Increment
  const increment = (id) => {
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item))
  }

  // ✅ Decrement
  const decrement = (id) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === id)
      if (existing.quantity === 1) return prev.filter(item => item.id !== id) // remove if 0
      return prev.map(item => item.id === id ? { ...item, quantity: item.quantity - 1 } : item)
    })
  }

  // ✅ Remove from cart
  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id))
  }

  // ✅ Add to wishlist
  const addToWishlist = (product) => {
    setWishlist(prev => {
      const existing = prev.find(item => item.id === product.id)
      if (existing) return prev // already in wishlist
      return [...prev, product]
    })
  }

  // ✅ Remove from wishlist
  const removeFromWishlist = (id) => {
    setWishlist(prev => prev.filter(item => item.id !== id))
  }

  return (
    <ShopContext.Provider value={{ cart, wishlist, addToCart, increment, decrement, removeFromCart, addToWishlist, removeFromWishlist }}>
      {children}
    </ShopContext.Provider>
  )
}

export function useShop() {
  return useContext(ShopContext)
}