import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { placeOrder } from '../supabase/orders'

export default function Checkout() {
  const { cartItems, cartTotal, refreshCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [placing, setPlacing] = useState(false)

  const handlePlaceOrder = async () => {
    setPlacing(true)
    const { error } = await placeOrder(user.id, cartItems, cartTotal)
    setPlacing(false)

    if (error) {
      alert('Failed to place order: ' + error.message)
    } else {
      await refreshCart()
      alert('Order placed successfully!')
      navigate('/orders')
    }
  }

  if (cartItems.length === 0) {
    return <p className="text-center mt-16">Your cart is empty.</p>
  }

  return (
    <div className="max-w-2xl mx-auto mt-8 px-4">
      <h2 className="text-2xl font-bold mb-6">Checkout</h2>

      <div className="border rounded p-4 space-y-2 mb-6">
        {cartItems.map((item) => (
          <div key={item.id} className="flex justify-between text-sm">
            <span>{item.products.name} × {item.quantity}</span>
            <span>₹{item.quantity * item.products.price}</span>
          </div>
        ))}
        <hr />
        <div className="flex justify-between font-bold text-lg">
          <span>Total</span>
          <span>₹{cartTotal}</span>
        </div>
      </div>

      <button
        onClick={handlePlaceOrder}
        disabled={placing}
        className="w-full bg-black text-white py-3 rounded hover:bg-gray-800"
      >
        {placing ? 'Placing order...' : 'Place Order (Cash on Delivery)'}
      </button>
    </div>
  )
}