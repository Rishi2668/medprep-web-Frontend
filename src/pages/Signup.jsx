import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { GoogleLogin } from '@react-oauth/google'
import { loginWithGoogle, signup } from '../services/api'

function Signup({ onAuthSuccess }) {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)
    try {
      const response = await signup(form)
      onAuthSuccess(response.data)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.detail || 'Signup failed.')
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const response = await loginWithGoogle({ credential: credentialResponse.credential })
      onAuthSuccess(response.data)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.detail || 'Google signup failed.')
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 p-4 dark:bg-slate-950">
      <div className="mx-auto mt-16 w-full max-w-md glass-card">
        <h1 className="mb-1 text-2xl font-bold">Create account</h1>
        <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">Start tracking your preparation journey</p>
        {error ? (
          <div className="mb-3 rounded-lg border border-rose-200 bg-rose-50 p-2 text-sm text-rose-700">{error}</div>
        ) : null}
        <form className="space-y-3" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Full name"
            value={form.name}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900"
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900"
            required
          />
          <input
            type="password"
            placeholder="Password (min 6 chars)"
            value={form.password}
            onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900"
            required
          />
          <button type="submit" className="w-full rounded-xl bg-brand-600 py-2 font-semibold text-white">
            {loading ? 'Creating...' : 'Sign Up'}
          </button>
        </form>
        <div className="my-4 border-t border-slate-200" />
        {googleClientId ? (
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => setError('Google signup failed.')}
            text="signup_with"
          />
        ) : (
          <p className="text-sm text-amber-700">Set VITE_GOOGLE_CLIENT_ID in frontend .env to enable Google signup.</p>
        )}
        <p className="mt-4 text-sm">
          Already have an account? <Link to="/login" className="font-semibold text-brand-700">Sign in</Link>
        </p>
      </div>
    </div>
  )
}

export default Signup

