import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { updateProfile } from '../supabase/profiles'

export default function Profile() {
  const { user, profile } = useAuth()
  const [form, setForm] = useState({ full_name: '', phone: '', address: '' })
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (profile) {
      setForm({
        full_name: profile.full_name || '',
        phone: profile.phone || '',
        address: profile.address || ''
      })
    }
  }, [profile])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setSaved(false)
    const { error } = await updateProfile(user.id, form)
    setSaving(false)
    if (!error) {
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    }
  }

  if (!profile) return <p className="text-center mt-10">Loading profile...</p>

  return (
    <div className="max-w-md mx-auto mt-12 px-4">
      <h2 className="text-2xl font-bold mb-6">My Profile</h2>

      <div className="mb-4 p-3 bg-gray-100 rounded text-sm text-gray-600">
        Email: {user.email} <span className="text-xs">(cannot be changed here)</span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="full_name"
          placeholder="Full Name"
          value={form.full_name}
          onChange={handleChange}
          className="w-full border p-2 rounded transition-colors duration-200 focus:border-black focus:outline-none"
        />
        <input
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          className="w-full border p-2 rounded transition-colors duration-200 focus:border-black focus:outline-none"
        />
        <textarea
          name="address"
          placeholder="Shipping Address"
          value={form.address}
          onChange={handleChange}
          className="w-full border p-2 rounded transition-colors duration-200 focus:border-black focus:outline-none"
        />
        <button
          type="submit"
          disabled={saving}
          className="w-full bg-black text-white py-2 rounded transition-all duration-200
                     hover:bg-gray-800 active:scale-95 disabled:opacity-50"
        >
          {saving ? 'Saving...' : saved ? 'Saved ✓' : 'Save Changes'}
        </button>
      </form>
    </div>
  )
}