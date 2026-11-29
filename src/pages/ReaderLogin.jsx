
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL
function ReaderLogin() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    email: '',
    password: ''
  })

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/api/readers/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Login failed')
      }

      sessionStorage.setItem('readerToken', data.token)
      sessionStorage.setItem('readerUsername', data.username)

      navigate('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="reader-auth-page">
      <div className="reader-auth-card reader-login-card">

        <h1>Sign In</h1>
        <p>Sign in to explore articles and research papers.</p>

        {error && (
          <p className="reader-auth-error">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="reader-login-form">

          <div className="reader-login-field">
            <label htmlFor="reader-email">E-Mail:</label>
            <input
              id="reader-email"
              type="email"
              name="email"
              placeholder="Enter your email address"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="reader-login-field">
            <label htmlFor="reader-password">Password:</label>
            <input
              id="reader-password"
              type="password"
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="reader-login-button-wrap">
            <button
              type="submit"
              className="reader-login-button"
              disabled={loading}
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </div>

        </form>

        <div className="reader-reset-section">
          <Link to="/reader/reset-password">
            Reset Password?
          </Link>
        </div>

        <p className="reader-signup-text">
          Don't have an account?{' '}
          <Link to="/reader/signup">Sign Up</Link>
        </p>

      </div>
    </div>
  )
}

export default ReaderLogin
