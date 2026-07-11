import { Link } from 'react-router-dom'
import { useWishlist } from '../context/WishlistContext'
import ProductCard from '../components/ProductCard'

export default function Wishlist() {
  const { wishlist } = useWishlist()

  if (wishlist.length === 0) {
    return (
      <div className="text-center mt-16">
        <p className="text-lg mb-4">Your wishlist is empty.</p>
        <Link to="/" className="text-blue-600 underline">Browse watches</Link>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto mt-8 px-4">
      <h2 className="text-2xl font-bold mb-6">Your Wishlist</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {wishlist.map((item) => (
          <div key={item.id} className="animate-[fadeIn_0.3s_ease-in-out]">
            <ProductCard product={item.products} />
          </div>
        ))}
      </div>
    </div>
  )
}