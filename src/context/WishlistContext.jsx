import { createContext, useContext, useEffect, useState } from 'react'
import { useAuth } from './AuthContext'
import { getWishlist, toggleWishlist } from '../supabase/wishlist'

const WishlistContext = createContext()

export function WishlistProvider({ children }) {
  const { user } = useAuth()
  const [wishlist, setWishlist] = useState([])

  const refreshWishlist = async () => {
    if (!user) {
      setWishlist([])
      return
    }
    const { data, error } = await getWishlist(user.id)
    if (!error) setWishlist(data)
  }

  useEffect(() => {
    refreshWishlist()
  }, [user])

  const isLiked = (productId) => wishlist.some((w) => w.product_id === productId)

  const toggleLike = async (productId) => {
    if (!user) return { error: 'not_logged_in' }
    await toggleWishlist(user.id, productId)
    await refreshWishlist()
  }

  return (
    <WishlistContext.Provider value={{ wishlist, isLiked, toggleLike, refreshWishlist }}>
      {children}
    </WishlistContext.Provider>
  )
}

export const useWishlist = () => useContext(WishlistContext)