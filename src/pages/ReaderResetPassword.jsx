
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'

const API_URL = 'http://localhost:5000'

function ReaderResetPassword() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    setError('')
    setLoading(true)

    try {
      const endpoint = token ? '/reset' : '/request'

      const body = token
        ? { token, password }
        : { email }

      const response = await fetch(
        `${API_URL}/api/password-reset${endpoint}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(body)
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong')
      }

      setMessage(
        token
          ? 'Password reset successful. You can now sign in.'
          : 'If your account exists, a reset link will be available in the backend terminal.'
      )

      setEmail('')
      setPassword('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="reader-auth-page">
      <div className="reader-auth-card">
        <h1>{token ? 'Create New Password' : 'Reset Password'}</h1>

        <p>
          {token
            ? 'Enter your new password below.'
            : 'Enter your registered email address to request a password reset.'}
        </p>

        {message && <p className="reader-reset-success">{message}</p>}
        {error && <p className="reader-auth-error">{error}</p>}

        <form onSubmit={handleSubmit} className="reader-login-form">
          {!token ? (
            <div className="reader-login-field">
              <label htmlFor="reset-email">Email</label>
              <input
                id="reset-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </div>
          ) : (
            <div className="reader-login-field">
              <label htmlFor="new-password">New Password</label>
              <input
                id="new-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter new password"
                minLength="8"
                required
              />
            </div>
          )}

          <div className="reader-login-button-wrap">
            <button
              type="submit"
              className="reader-login-button"
              disabled={loading}
            >
              {loading
                ? 'Please wait...'
                : token
                  ? 'Reset Password'
                  : 'Send Reset Link'}
            </button>
          </div>
        </form>

        <p className="reader-signup-text">
          <Link to="/reader/login">Back to Sign In</Link>
        </p>
      </div>
    </div>
  )
}

export default ReaderResetPassword
