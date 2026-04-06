import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Signup from './pages/Signup'
import { setAuthToken } from './services/api'
import { useEffect, useState } from 'react'

function ProtectedRoute({ isAuthenticated, children }) {
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return children
}

function App() {
  const [auth, setAuth] = useState(() => {
    const token = localStorage.getItem('auth_token')
    const user = localStorage.getItem('auth_user')
    return { token, user: user ? JSON.parse(user) : null }
  })

  useEffect(() => {
    setAuthToken(auth.token)
  }, [auth.token])

  const handleAuthSuccess = (data) => {
    localStorage.setItem('auth_token', data.access_token)
    localStorage.setItem('auth_user', JSON.stringify(data.user))
    setAuth({ token: data.access_token, user: data.user })
  }

  const handleLogout = () => {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('auth_user')
    setAuthToken(null)
    setAuth({ token: null, user: null })
  }

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute isAuthenticated={Boolean(auth.token)}>
              <Dashboard onLogout={handleLogout} user={auth.user} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/login"
          element={auth.token ? <Navigate to="/" replace /> : <Login onAuthSuccess={handleAuthSuccess} />}
        />
        <Route
          path="/signup"
          element={auth.token ? <Navigate to="/" replace /> : <Signup onAuthSuccess={handleAuthSuccess} />}
        />
      </Routes>
    </Router>
  )
}

export default App
