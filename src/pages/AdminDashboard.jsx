import { useEffect, useState } from 'react'
import { addProduct, getProducts, updateProduct, deleteProduct } from '../supabase/products'

export default function AdminDashboard() {
  const [products, setProducts] = useState([])
  const [form, setForm] = useState({
    name: '', brand: '', description: '', price: '', stock: '', image_url: '', category: ''
  })
  const [editingId, setEditingId] = useState(null)

  const fetchProducts = async () => {
    const { data, error } = await getProducts()
    if (!error) setProducts(data)
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const resetForm = () => {
    setForm({ name: '', brand: '', description: '', price: '', stock: '', image_url: '', category: '' })
    setEditingId(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const payload = { ...form, price: Number(form.price), stock: Number(form.stock) }

    if (editingId) {
      const { error } = await updateProduct(editingId, payload)
      if (error) return alert(error.message)
    } else {
      const { error } = await addProduct(payload)
      if (error) return alert(error.message)
    }

    resetForm()
    fetchProducts()
  }

  const handleEdit = (product) => {
    setForm({
      name: product.name,
      brand: product.brand,
      description: product.description,
      price: product.price,
      stock: product.stock,
      image_url: product.image_url,
      category: product.category
    })
    setEditingId(product.id)
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this watch?')) return
    const { error } = await deleteProduct(id)
    if (error) return alert(error.message)
    fetchProducts()
  }

  return (
    <div className="max-w-4xl mx-auto mt-10 px-4">
      <h2 className="text-2xl font-bold mb-6">Admin Dashboard</h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-3 mb-10 border p-4 rounded">
        <input name="name" placeholder="Watch Name" value={form.name} onChange={handleChange} className="border p-2 rounded" required />
        <input name="brand" placeholder="Brand" value={form.brand} onChange={handleChange} className="border p-2 rounded" />
        <input name="price" type="number" placeholder="Price" value={form.price} onChange={handleChange} className="border p-2 rounded" required />
        <input name="stock" type="number" placeholder="Stock" value={form.stock} onChange={handleChange} className="border p-2 rounded" />
        <input name="category" placeholder="Category" value={form.category} onChange={handleChange} className="border p-2 rounded" />
        <input name="image_url" placeholder="Image URL" value={form.image_url} onChange={handleChange} className="border p-2 rounded" />
        <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} className="border p-2 rounded col-span-2" />
        <button type="submit" className="col-span-2 bg-black text-white py-2 rounded hover:bg-gray-800">
          {editingId ? 'Update Watch' : 'Add Watch'}
        </button>
      </form>

      <div className="space-y-3">
        {products.map((p) => (
          <div key={p.id} className="flex justify-between items-center border p-3 rounded">
            <div className="flex items-center gap-3">
              <img src={p.image_url} alt={p.name} className="w-12 h-12 object-cover rounded" />
              <div>
                <p className="font-semibold">{p.name}</p>
                <p className="text-sm text-gray-500">₹{p.price} • Stock: {p.stock}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => handleEdit(p)} className="bg-blue-500 text-white px-3 py-1 rounded text-sm">Edit</button>
              <button onClick={() => handleDelete(p.id)} className="bg-red-500 text-white px-3 py-1 rounded text-sm">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}