import { createContext, useContext, useEffect, useState } from 'react'
import { useAuth } from './AuthContext'
import { getCartItems, addToCart, updateCartQty, removeFromCart, clearCart } from '../supabase/cart'

const CartContext = createContext()

export function CartProvider({ children }) {
  const { user } = useAuth()
  const [cartItems, setCartItems] = useState([])
  const [loading, setLoading] = useState(false)

  const refreshCart = async () => {
    if (!user) {
      setCartItems([])
      return
    }
    setLoading(true)
    const { data, error } = await getCartItems(user.id)
    if (!error) setCartItems(data)
    setLoading(false)
  }

  useEffect(() => {
    refreshCart()
  }, [user])

  const addItem = async (productId, qty = 1) => {
    if (!user) return { error: 'not_logged_in' }
    const { error } = await addToCart(user.id, productId, qty)
    if (!error) await refreshCart()
    return { error }
  }

  const updateItem = async (cartId, qty) => {
    if (qty < 1) return
    await updateCartQty(cartId, qty)
    await refreshCart()
  }

  const removeItem = async (cartId) => {
    await removeFromCart(cartId)
    await refreshCart()
  }

  const emptyCart = async () => {
    if (!user) return
    await clearCart(user.id)
    await refreshCart()
  }

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)
  const cartTotal = cartItems.reduce((sum, item) => sum + item.quantity * item.products.price, 0)

  return (
    <CartContext.Provider
      value={{ cartItems, loading, addItem, updateItem, removeItem, emptyCart, cartCount, cartTotal, refreshCart }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)