import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getProductById } from '../supabase/products'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import StarRating from '../components/StarRating'

export default function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [qty, setQty] = useState(1)
  const { addItem } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    getProductById(id).then(({ data }) => setProduct(data))
  }, [id])

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/signin')
      return
    }
    const { error } = await addItem(product.id, qty)
    if (error) alert('Failed to add to cart')
    else alert('Added to cart!')
  }

  if (!product) return <p className="text-center mt-10">Loading...</p>

  return (
    <div className="max-w-5xl mx-auto mt-8 px-4 grid md:grid-cols-2 gap-8">
      <img
        src={product.image_url || 'https://via.placeholder.com/500'}
        alt={product.name}
        className="w-full rounded-lg object-cover"
      />
      <div>
        <p className="text-gray-500">{product.brand}</p>
        <h1 className="text-2xl font-bold">{product.name}</h1>
        <div className="mt-2">
          <StarRating rating={product.rating} size="text-lg" />
        </div>
        <p className="text-3xl font-bold mt-4">₹{product.price}</p>
        <p className="text-sm text-gray-500 mt-1">
          {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
        </p>
        <p className="mt-4 text-gray-700">{product.description}</p>

        <div className="flex items-center gap-3 mt-6">
          <input
            type="number"
            min="1"
            max={product.stock}
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
            className="border w-16 p-2 rounded"
          />
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="bg-yellow-500 px-6 py-2 rounded hover:bg-yellow-600 disabled:opacity-50 transition-all duration-200 active:scale-95"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}