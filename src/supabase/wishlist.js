import { supabase } from './supabaseClient'

export async function getWishlist(userId) {
  const { data, error } = await supabase
    .from('wishlist')
    .select('id, product_id, products(*)')
    .eq('user_id', userId)
  return { data, error }
}

export async function toggleWishlist(userId, productId) {
  const { data: existing } = await supabase
    .from('wishlist')
    .select('id')
    .eq('user_id', userId)
    .eq('product_id', productId)
    .maybeSingle()

  if (existing) {
    await supabase.from('wishlist').delete().eq('id', existing.id)
    return { liked: false }
  } else {
    await supabase.from('wishlist').insert([{ user_id: userId, product_id: productId }])
    return { liked: true }
  }
}