import { supabase } from './supabaseClient'

// Get all cart items for logged in user (joined with product info)
export async function getCartItems(userId) {
  const { data, error } = await supabase
    .from('cart')
    .select('id, quantity, product_id, products(*)')
    .eq('user_id', userId)
  return { data, error }
}

// Add item to cart (or increase quantity if it already exists)
export async function addToCart(userId, productId, quantity = 1) {
  // check if it already exists
  const { data: existing } = await supabase
    .from('cart')
    .select('*')
    .eq('user_id', userId)
    .eq('product_id', productId)
    .maybeSingle()

  if (existing) {
    const { data, error } = await supabase
      .from('cart')
      .update({ quantity: existing.quantity + quantity })
      .eq('id', existing.id)
      .select()
    return { data, error }
  } else {
    const { data, error } = await supabase
      .from('cart')
      .insert([{ user_id: userId, product_id: productId, quantity }])
      .select()
    return { data, error }
  }
}

// Update quantity of a cart item
export async function updateCartQty(cartId, quantity) {
  const { data, error } = await supabase
    .from('cart')
    .update({ quantity })
    .eq('id', cartId)
    .select()
  return { data, error }
}

// Remove item from cart
export async function removeFromCart(cartId) {
  const { error } = await supabase
    .from('cart')
    .delete()
    .eq('id', cartId)
  return { error }
}

// Clear entire cart (after checkout)
export async function clearCart(userId) {
  const { error } = await supabase
    .from('cart')
    .delete()
    .eq('user_id', userId)
  return { error }
}