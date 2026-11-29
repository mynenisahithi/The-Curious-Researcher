 
import { useNavigate } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'

function Articles() {
  const navigate = useNavigate()

  const [articles, setArticles] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchArticles = async () => {
      const adminToken = sessionStorage.getItem('adminToken')
      const readerToken = sessionStorage.getItem('readerToken')
      const token = adminToken || readerToken

      if (!token) {
        navigate('/reader/login', { replace: true })
        return
      }

      try {
        const response = await fetch(
          'http://localhost:5000/api/articles',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        if (response.status === 401 || response.status === 403) {
          sessionStorage.removeItem(
            adminToken ? 'adminToken' : 'readerToken'
          )

          sessionStorage.removeItem(
            adminToken ? 'adminUsername' : 'readerUsername'
          )

          navigate('/reader/login', { replace: true })
          return
        }

        if (!response.ok) {
          throw new Error('Unable to load articles')
        }

        const data = await response.json()
        setArticles(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchArticles()
  }, [navigate])

  const categories = useMemo(() => {
    return [
      'All',
      ...new Set(
        articles
          .map((article) => article.category)
          .filter(Boolean)
      )
    ]
  }, [articles])

  const filteredArticles = articles.filter((article) => {
    const searchText = search.toLowerCase()

    const matchesSearch =
      article.title.toLowerCase().includes(searchText) ||
      article.description.toLowerCase().includes(searchText)

    const matchesCategory =
      category === 'All' || article.category === category

    return matchesSearch && matchesCategory
  })

  return (
    <main className="articles-page">
      <section className="page-heading">
        <h1>Explore Articles</h1>
        <p>
          Discover ideas, research, science and technology.
        </p>
      </section>

      <section className="article-filters">
        <input
          type="text"
          placeholder="Search articles..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((item) => (
            <option value={item} key={item}>
              {item === 'All' ? 'All Categories' : item}
            </option>
          ))}
        </select>
      </section>

      {loading && <p>Loading articles...</p>}

      {error && <p className="error-message">{error}</p>}

      {!loading && !error && filteredArticles.length === 0 && (
        <p>No matching articles found.</p>
      )}

      {!loading && !error && filteredArticles.length > 0 && (
        <div className="articles-grid">
          {filteredArticles.map((article) => (
            <article
              className="article-card"
              key={article._id}
              onClick={() => navigate(`/articles/${article._id}`)}
              style={{ cursor: 'pointer' }}
            >
              <span>{article.category}</span>
              <h2>{article.title}</h2>
              <p>{article.description}</p>

              <small>
                {article.createdAt
                  ? new Date(article.createdAt).toLocaleDateString()
                  : 'Recently published'}
              </small>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  navigate(`/articles/${article._id}`)
                }}
              >
                Read More →
              </button>
            </article>
          ))}
        </div>
      )}
    </main>
  )
}

export default Articles
