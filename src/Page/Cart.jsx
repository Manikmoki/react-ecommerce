import React from 'react'
import { useShop } from '../Context/ShopContext'
import { Link } from 'react-router-dom'

export default function Cart() {
  const { cart, increment, decrement, removeFromCart } = useShop()

  if (cart.length === 0) return (
    <div style={{ padding: '40px', margin: '35px', textAlign: 'center' }}>
      <h3>Your cart is empty</h3>
      <Link to="/product">← Continue Shopping</Link>
    </div>
  )

  const total = cart.reduce((sum, item) => {
    const price = parseFloat(item.price.replace('$', ''))
    return sum + price * item.quantity
  }, 0)

  return (
    <div style={{ padding: '20px' }}>
      <h2>🛒 Cart</h2>
      {cart.map(item => (
        <div key={item.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #eee', padding: '15px 0' }}>
          <div>
            <h5>{item.name}</h5>
            <p>{item.price}</p>
          </div>

          {/* ✅ Increment / Decrement */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button className="btn btn-outline-secondary btn-sm" onClick={() => decrement(item.id)}>−</button>
            <span>{item.quantity}</span>
            <button className="btn btn-outline-secondary btn-sm" onClick={() => increment(item.id)}>+</button>
          </div>

          <button className="btn btn-danger btn-sm" onClick={() => removeFromCart(item.id)}>Remove</button>
        </div>
      ))}
      <h4 style={{ marginTop: '20px' }}>Total: ${total.toFixed(2)}</h4>
    </div>
  )
}