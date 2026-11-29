 
import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

function ArticleDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const response = await fetch(
          'http://localhost:5000/api/articles'
        )

        if (!response.ok) {
          throw new Error('Unable to load article')
        }

        const articles = await response.json()

        const selectedArticle = articles.find(
          (item) => item._id === id
        )

        if (!selectedArticle) {
          throw new Error('Article not found')
        }

        setArticle(selectedArticle)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchArticle()
  }, [id])

  if (loading) {
    return <main className="article-details"><p>Loading article...</p></main>
  }

  if (error) {
    return (
      <main className="article-details">
        <h2>{error}</h2>
        <button onClick={() => navigate('/articles')}>
          Back to Articles
        </button>
      </main>
    )
  }

  return (
    <main className="article-details">
      <div className="article-reading">
        <button
          className="back-button"
          onClick={() => navigate('/articles')}
        >
          ← Back to Articles
        </button>

        <header className="article-header">
          <span className="article-category">
            {article.category}
          </span>

          <h1>{article.title}</h1>

          <p className="article-description">
            {article.description}
          </p>

          <div className="article-meta">
            <span>By {article.author || 'The Curious Researcher'}</span>
            <span>
              {article.createdAt
                ? new Date(article.createdAt).toLocaleDateString()
                : 'Recently published'}
            </span>
          </div>
        </header>

        <hr />

        <section className="article-content">
          {article.content.split('\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </section>

        <hr />

        <footer className="article-footer">
          <p>Thank you for reading The Curious Researcher.</p>
          <button onClick={() => navigate('/articles')}>
            Explore More Articles
          </button>
        </footer>
      </div>
    </main>
  )
}

export default ArticleDetails
