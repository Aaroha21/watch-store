import { supabase } from './supabaseClient'

export async function placeOrder(userId, cartItems, totalAmount) {
  const { data: order, error: orderError } = await supabase
    .from('orders')
    .insert([{ user_id: userId, total_amount: totalAmount, status: 'pending' }])
    .select()
    .single()

  if (orderError) return { error: orderError }

  const orderItems = cartItems.map((item) => ({
    order_id: order.id,
    product_id: item.product_id,
    quantity: item.quantity,
    price: item.products.price
  }))

  const { error: itemsError } = await supabase
    .from('order_items')
    .insert(orderItems)

  if (itemsError) return { error: itemsError }

  await supabase.from('cart').delete().eq('user_id', userId)

  return { data: order, error: null }
}

export async function getUserOrders(userId) {
  const { data, error } = await supabase
    .from('orders')
    .select('*, order_items(*, products(name, image_url))')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  return { data, error }
}

export async function cancelOrder(orderId) {
  const { data, error } = await supabase
    .from('orders')
    .update({ status: 'cancelled' })
    .eq('id', orderId)
    .select()
  return { data, error }
}