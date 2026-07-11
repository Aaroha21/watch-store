import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { cartItems, updateItem, removeItem, cartTotal, loading } = useCart()
  const navigate = useNavigate()

  if (loading) return <p className="text-center mt-10">Loading cart...</p>

  if (cartItems.length === 0) {
    return (
      <div className="text-center mt-16">
        <p className="text-lg mb-4">Your cart is empty.</p>
        <Link to="/" className="text-blue-600 underline">Continue shopping</Link>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto mt-8 px-4">
      <h2 className="text-2xl font-bold mb-6">Your Cart</h2>

      <div className="space-y-4">
        {cartItems.map((item) => (
          <div key={item.id} className="flex items-center justify-between border-b pb-4">
            <div className="flex items-center gap-4">
              <img
                src={item.products.image_url || 'https://via.placeholder.com/80'}
                alt={item.products.name}
                className="w-20 h-20 object-cover rounded"
              />
              <div>
                <p className="font-medium">{item.products.name}</p>
                <p className="text-sm text-gray-500">₹{item.products.price} each</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="number"
                min="1"
                max={item.products.stock}
                value={item.quantity}
                onChange={(e) => updateItem(item.id, Number(e.target.value))}
                className="border w-16 p-1 rounded text-center"
              />
              <p className="w-20 text-right font-semibold">
                ₹{item.quantity * item.products.price}
              </p>
              <button
                onClick={() => removeItem(item.id)}
                className="text-red-500 text-sm hover:underline"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-between items-center">
        <p className="text-xl font-bold">Total: ₹{cartTotal}</p>
        <button
          onClick={() => navigate('/checkout')}
          className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  )
}