import React from 'react'
import { useShop } from '../Context/ShopContext'
import { Link } from 'react-router-dom'

export default function Wishlist() {
  const { wishlist, removeFromWishlist, addToCart } = useShop()

  if (wishlist.length === 0) return (
    <div style={{ padding: '40px',margin:"35px", textAlign: 'center' }}>
      <h3>Your wishlist is empty</h3>
      <Link to="/product">← Continue Shopping</Link>
    </div>
  )

  return (
    <div style={{ padding: '20px' }}>
      <h2>♡ Wishlist</h2>
      {wishlist.map(item => (
        <div key={item.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #eee', padding: '15px 0' }}>
          <div>
            <h5>{item.name}</h5>
            <p>{item.price}</p>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button className="btn btn-primary btn-sm" onClick={() => addToCart(item)}>Move to Cart</button>
            <button className="btn btn-danger btn-sm" onClick={() => removeFromWishlist(item.id)}>Remove</button>
          </div>
        </div>
      ))}
    </div>
  )
}