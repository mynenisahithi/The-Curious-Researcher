 
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function ArticleManagement() {
  const navigate = useNavigate()
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')

  const token = sessionStorage.getItem('adminToken')

  useEffect(() => {
    if (!token) {
      navigate('/admin/login')
      return
    }

    fetchArticles()
  }, [])

  const fetchArticles = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/articles')
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to load articles')
      }

      setArticles(data)
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  const deleteArticle = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this article?'
    )

    if (!confirmDelete) return

    try {
      const response = await fetch(
        `http://localhost:5000/api/articles/${id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete article')
      }

      setArticles((previous) =>
        previous.filter((article) => article._id !== id)
      )

      setMessage('Article deleted successfully')
    } catch (error) {
      setMessage(error.message)
    }
  }

  return (
    <div className="admin-dashboard">

      <h1 className="management-page-title">
        Manage Articles
      </h1>

      <div className="article-management-actions">
        <button onClick={() => navigate('/admin/dashboard')}>
          Back to Dashboard
        </button>

        <button onClick={() => navigate('/admin/articles/add')}>
          + Add New Article
        </button>
      </div>

      {message && <p>{message}</p>}

      {loading ? (
        <p>Loading articles...</p>
      ) : articles.length === 0 ? (
        <p>No articles found. Add your first article!</p>
      ) : (
        <div className="article-list">
          {articles.map((article) => (
            <div className="dashboard-card" key={article._id}>
              <h3>{article.title}</h3>
              <p>Category: {article.category}</p>
              <p>{article.description}</p>

              <button onClick={() => deleteArticle(article._id)}>
                Delete Article
              </button>
            </div>
          ))}
        </div>
      )}

    </div>
  )
}

export default ArticleManagement
