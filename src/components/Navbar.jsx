import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import SearchBar from './SearchBar'

export default function Navbar({ onSearch, onResetSearch }) {
  const { user, profile, signOut } = useAuth()
  const { cartCount } = useCart()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await signOut()
    navigate('/signin')
  }

  return (
    <nav className="flex items-center gap-4 px-6 py-3 bg-gray-900 text-white flex-wrap">
      <Link to="/" onClick={onResetSearch} className="text-xl font-bold shrink-0">
        ⌚ WatchStore
      </Link>

      {onSearch && (
        <div className="flex-1 min-w-[150px]">
          <SearchBar key={onResetSearch ? 'search' : 'search'} onSearch={onSearch} />
        </div>
      )}

      <div className="flex gap-4 items-center shrink-0 flex-wrap">
        <Link to="/wishlist" className="hover:text-red-400 transition-colors duration-200">
          ❤️ Wishlist
        </Link>

        <Link to="/cart" className="relative hover:text-yellow-400 transition-colors duration-200">
          🛒 Cart
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-600 text-xs rounded-full px-1.5 animate-[fadeIn_0.2s_ease-in-out]">
              {cartCount}
            </span>
          )}
        </Link>

        {user ? (
          <>
            <Link to="/profile" className="hover:text-gray-300 transition-colors duration-200">
              👤 Profile
            </Link>
            {profile?.role === 'admin' && (
              <Link to="/admin" className="text-sm hover:text-gray-300 transition-colors duration-200">
                Admin
              </Link>
            )}
            <Link to="/orders" className="text-sm hover:text-gray-300 transition-colors duration-200">
              Orders
            </Link>
            <button
              onClick={handleLogout}
              className="bg-red-600 px-3 py-1 rounded hover:bg-red-700 text-sm transition-all duration-200 active:scale-95"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/signin" className="hover:text-gray-300 transition-colors duration-200">Sign In</Link>
            <Link to="/signup" className="hover:text-gray-300 transition-colors duration-200">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  )
}