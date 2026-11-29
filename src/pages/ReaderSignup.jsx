 
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL
function ReaderSignup() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    username: '',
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
      const response = await fetch(`${API_URL}/api/readers/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed')
      }

      alert('Account created successfully! Please sign in.')
      navigate('/reader/login')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="reader-auth-page">
      <div className="reader-auth-card reader-signup-card">
        <h1>Create Reader Account</h1>
        <p>Create an account to explore articles and research papers.</p>

        {error && <p className="reader-auth-error">{error}</p>}

        <form className="reader-signup-form" onSubmit={handleSubmit}>
          <div className="reader-login-field">
            <label htmlFor="username">Username:</label>
            <input
              id="username"
              type="text"
              name="username"
              placeholder="Enter your username"
              value={form.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="reader-login-field">
            <label htmlFor="email">E-Mail:</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="reader-login-field">
            <label htmlFor="password">Password:</label>
            <input
              id="password"
              type="password"
              name="password"
              placeholder="Create a password"
              value={form.password}
              onChange={handleChange}
              minLength={8}
              required
            />
          </div>

          <div className="reader-login-button-wrap">
            <button
              type="submit"
              className="reader-login-button"
              disabled={loading}
            >
              {loading ? 'Creating Account...' : 'Sign Up'}
            </button>
          </div>
        </form>

        <p className="reader-signup-text">
          Already have an account? <Link to="/reader/login">Sign In</Link>
        </p>
      </div>
    </div>
  )
}

export default ReaderSignup
