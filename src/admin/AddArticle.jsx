 
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function AddArticle() {
  const navigate = useNavigate()

  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')
  const [description, setDescription] = useState('')
  const [content, setContent] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')

    const token = sessionStorage.getItem('adminToken')

    if (!token) {
      navigate('/admin/login')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('http://localhost:5000/api/articles', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          title,
          category,
          description,
          content
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to add article')
      }

      setMessage('Article added successfully!')

      setTitle('')
      setCategory('')
      setDescription('')
      setContent('')

    } catch (error) {
      setMessage(error.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="admin-dashboard">

      <div className="article-form-container">

        <h1>Add New Article</h1>

        <p className="article-form-description">
          Create and publish a new article for The Curious Researcher.
          Share your ideas, discoveries and knowledge with readers.
        </p>

        <form className="article-form" onSubmit={handleSubmit}>

          <div className="article-form-group">
            <label>Article Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter article title"
              required
            />
          </div>

          <div className="article-form-group">
            <label>Category *</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option value="">Select category</option>
              <option value="Artificial Intelligence">Artificial Intelligence</option>
              <option value="Science">Science</option>
              <option value="Technology">Technology</option>
              <option value="History">History</option>
            </select>
          </div>

          <div className="article-form-group">
            <label>Short Description *</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write a short description of your article"
              rows="3"
              required
            />
          </div>

          <div className="article-form-group">
            <label>Article Content *</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your complete article here..."
              rows="10"
              required
            />
            <small>
              Write the complete article content in this section.
            </small>
          </div>

          {message && (
            <p className="article-form-message">
              {message}
            </p>
          )}

          <div className="article-form-actions">

            <button
              type="submit"
              className="article-form-submit"
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save Article'}
            </button>

            <button
              type="button"
              className="article-form-cancel"
              onClick={() => navigate('/admin/articles')}
            >
              Cancel
            </button>

          </div>

        </form>
      </div>
    </div>
  )
}

export default AddArticle
