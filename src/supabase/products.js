import { supabase } from './supabaseClient'

export async function addProduct(product) {
  const { data, error } = await supabase
    .from('products')
    .insert([product])
    .select()
  return { data, error }
}

export async function getProducts() {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })
  return { data, error }
}

export async function getProductById(id) {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single()
  return { data, error }
}

export async function updateProduct(id, updates) {
  const { data, error } = await supabase
    .from('products')
    .update(updates)
    .eq('id', id)
    .select()
  return { data, error }
}

export async function deleteProduct(id) {
  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', id)
  return { error }
}

// Get distinct brand list (for filter checkboxes)
export async function getBrands() {
  const { data, error } = await supabase
    .from('products')
    .select('brand')
  if (error) return { data: [], error }
  const unique = [...new Set(data.map((p) => p.brand).filter(Boolean))]
  return { data: unique, error: null }
}

// Full search + filter + sort
export async function searchProducts({
  query = '',
  category = '',
  brands = [],
  minPrice = null,
  maxPrice = null,
  minRating = 0,
  sortBy = 'newest'
}) {
  let q = supabase.from('products').select('*')

  if (query) {
    q = q.or(`name.ilike.%${query}%,brand.ilike.%${query}%,category.ilike.%${query}%`)
  }
  if (category) {
    q = q.eq('category', category)
  }
  if (brands.length > 0) {
    q = q.in('brand', brands)
  }
  if (minPrice !== null) {
    q = q.gte('price', minPrice)
  }
  if (maxPrice !== null) {
    q = q.lte('price', maxPrice)
  }
  if (minRating > 0) {
    q = q.gte('rating', minRating)
  }

  switch (sortBy) {
    case 'price_low':
      q = q.order('price', { ascending: true })
      break
    case 'price_high':
      q = q.order('price', { ascending: false })
      break
    case 'rating':
      q = q.order('rating', { ascending: false })
      break
    default:
      q = q.order('created_at', { ascending: false })
  }

  const { data, error } = await q
  return { data, error }
}