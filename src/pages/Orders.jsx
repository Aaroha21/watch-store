import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { getUserOrders, cancelOrder } from '../supabase/orders'

export default function Orders() {
  const { user } = useAuth()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [cancellingId, setCancellingId] = useState(null)

  const fetchOrders = async () => {
    const { data, error } = await getUserOrders(user.id)
    if (!error) setOrders(data)
    setLoading(false)
  }

  useEffect(() => {
    if (user) fetchOrders()
  }, [user])

  const handleCancel = async (orderId) => {
    if (!confirm('Cancel this order?')) return
    setCancellingId(orderId)
    const { error } = await cancelOrder(orderId)
    if (error) {
      alert('Could not cancel order: ' + error.message)
    } else {
      await fetchOrders()
    }
    setCancellingId(null)
  }

  if (loading) return <p className="text-center mt-10">Loading orders...</p>
  if (orders.length === 0) return <p className="text-center mt-10">No orders yet.</p>

  const statusStyles = {
    pending: 'bg-yellow-100 text-yellow-700',
    shipped: 'bg-blue-100 text-blue-700',
    delivered: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700'
  }

  return (
    <div className="max-w-3xl mx-auto mt-8 px-4 space-y-6">
      <h2 className="text-2xl font-bold">Your Orders</h2>
      {orders.map((order) => (
        <div
          key={order.id}
          className="border rounded p-4 transition-all duration-300 hover:shadow-md"
        >
          <div className="flex justify-between items-center text-sm text-gray-500 mb-2">
            <span>Order #{order.id.slice(0, 8)}</span>
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium capitalize transition-colors duration-300 ${statusStyles[order.status]}`}>
              {order.status}
            </span>
          </div>

          {order.order_items.map((item) => (
            <div key={item.id} className="flex items-center gap-3 py-2 border-t">
              <img
                src={item.products?.image_url || 'https://via.placeholder.com/50'}
                alt={item.products?.name}
                className="w-12 h-12 object-cover rounded transition-transform duration-200 hover:scale-110"
              />
              <div className="flex-1">
                <p className="text-sm">{item.products?.name}</p>
                <p className="text-xs text-gray-500">Qty: {item.quantity} × ₹{item.price}</p>
              </div>
            </div>
          ))}

          <div className="flex justify-between items-center mt-3">
            <p className="font-bold">Total: ₹{order.total_amount}</p>
            {order.status === 'pending' && (
              <button
                onClick={() => handleCancel(order.id)}
                disabled={cancellingId === order.id}
                className="text-red-600 border border-red-600 px-3 py-1 rounded text-sm
                           transition-all duration-200 hover:bg-red-600 hover:text-white
                           active:scale-95 disabled:opacity-50"
              >
                {cancellingId === order.id ? 'Cancelling...' : 'Cancel Order'}
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}