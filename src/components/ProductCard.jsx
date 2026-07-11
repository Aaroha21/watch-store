import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useWishlist } from '../context/WishlistContext'
import StarRating from './StarRating'

export default function ProductCard({ product }) {
  const { user } = useAuth()
  const { isLiked, toggleLike } = useWishlist()
  const navigate = useNavigate()
  const liked = isLiked(product.id)

  const handleLike = (e) => {
    e.preventDefault()
    if (!user) {
      navigate('/signin')
      return
    }
    toggleLike(product.id)
  }

  return (
    <Link
      to={`/product/${product.id}`}
      className="relative border rounded-lg p-3 bg-white flex flex-col
                 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
    >
      <button
        onClick={handleLike}
        className="absolute top-4 right-4 z-10 text-xl transition-transform duration-200
                   active:scale-125 hover:scale-110"
      >
        <span className={`transition-all duration-300 ${liked ? 'scale-110' : 'scale-100'}`}>
          {liked ? '❤️' : '🤍'}
        </span>
      </button>

      <img
        src={product.image_url || 'https://via.placeholder.com/300'}
        alt={product.name}
        className="w-full h-48 object-cover rounded transition-transform duration-300 hover:scale-105"
      />
      <div className="mt-3 flex-1 flex flex-col">
        <p className="text-xs text-gray-500">{product.brand}</p>
        <h3 className="font-medium text-sm line-clamp-2">{product.name}</h3>
        <div className="mt-1">
          <StarRating rating={product.rating} />
        </div>
        <p className="mt-auto pt-2 font-bold text-lg">₹{product.price}</p>
        {product.stock === 0 && (
          <span className="text-red-500 text-xs">Out of stock</span>
        )}
      </div>
    </Link>
  )
}