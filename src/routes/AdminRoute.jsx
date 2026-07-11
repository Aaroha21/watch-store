import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function AdminRoute({ children }) {
  const { user, profile, loading } = useAuth()

  if (loading) return <p className="text-center mt-10">Loading...</p>
  if (!user) return <Navigate to="/signin" replace />
  if (profile?.role !== 'admin') return <Navigate to="/" replace />

  return children
}