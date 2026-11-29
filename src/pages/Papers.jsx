 
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Papers() {
  const navigate = useNavigate()

  const [papers, setPapers] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [error, setError] = useState('')

  const API_URL = 'http://localhost:5000'

  useEffect(() => {
    const fetchPapers = async () => {
      const adminToken = sessionStorage.getItem('adminToken')
      const readerToken = sessionStorage.getItem('readerToken')
      const token = adminToken || readerToken

      if (!token) {
        navigate('/reader/login', { replace: true })
        return
      }

      try {
        const response = await fetch(`${API_URL}/api/papers`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })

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
          throw new Error('Unable to fetch research papers')
        }

        const data = await response.json()
        setPapers(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchPapers()
  }, [navigate])

  const handlePdfAccess = async (e, paper, action) => {
    e.preventDefault()

    const token =
      sessionStorage.getItem('adminToken') ||
      sessionStorage.getItem('readerToken')

    if (!token) {
      navigate('/reader/login')
      return
    }

    // Open a blank tab immediately to avoid popup blocking
    const pdfWindow =
      action === 'view' ? window.open('about:blank', '_blank') : null

    try {
      const response = await fetch(
        `${API_URL}/api/papers/${paper._id}/pdf${action === 'download' ? '?download=1' : ''}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      if (!response.ok) {
        if (pdfWindow) pdfWindow.close()

        if (response.status === 401 || response.status === 403) {
          sessionStorage.removeItem('adminToken')
          sessionStorage.removeItem('readerToken')
          sessionStorage.removeItem('adminUsername')
          sessionStorage.removeItem('readerUsername')
          navigate('/reader/login')
          return
        }

        throw new Error('Unable to access PDF')
      }

      const blob = await response.blob()
      const pdfObjectUrl = URL.createObjectURL(blob)

      if (action === 'view') {
        if (pdfWindow) {
          pdfWindow.location.href = pdfObjectUrl
        } else {
          window.location.href = pdfObjectUrl
        }
      } else {
        const link = document.createElement('a')
        link.href = pdfObjectUrl
        link.download = `${paper.title}.pdf`
        document.body.appendChild(link)
        link.click()
        link.remove()
      }

      setTimeout(() => {
        URL.revokeObjectURL(pdfObjectUrl)
      }, 60000)
    } catch (error) {
      if (pdfWindow) pdfWindow.close()
      alert(error.message)
    }
  }

  const categories = [
    'All',
    ...new Set(
      papers.map((paper) => paper.category).filter(Boolean)
    )
  ]

  const filteredPapers = papers.filter((paper) => {
    const searchText = search.toLowerCase()

    const matchesSearch =
      paper.title.toLowerCase().includes(searchText) ||
      paper.authors.toLowerCase().includes(searchText) ||
      paper.abstract.toLowerCase().includes(searchText)

    const matchesCategory =
      category === 'All' || paper.category === category

    return matchesSearch && matchesCategory
  })

  return (
    <div className="page-container">
      <section className="page-heading">
        <h1>Research Papers</h1>
        <p>
          Explore research publications, scientific discoveries,
          and academic studies.
        </p>
      </section>

      <div className="article-filters">
        <input
          type="text"
          placeholder="Search research papers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p>Loading research papers...</p>
      ) : error ? (
        <p className="error-message">{error}</p>
      ) : filteredPapers.length === 0 ? (
        <p className="empty-message">
          No research papers found.
        </p>
      ) : (
        <div className="articles-grid">
          {filteredPapers.map((paper) => (
            <article className="article-card" key={paper._id}>
              <span className="article-category">
                {paper.category}
              </span>

              <h2>{paper.title}</h2>

              <p>
                <strong>Authors:</strong> {paper.authors}
              </p>

              {paper.publication && (
                <p>
                  <strong>Publication:</strong> {paper.publication}
                </p>
              )}

              {paper.publicationDate && (
                <p>
                  <strong>Date:</strong>{' '}
                  {new Date(
                    paper.publicationDate
                  ).toLocaleDateString()}
                </p>
              )}

              <p>{paper.abstract}</p>

              {paper.pdfPath && (
                <div className="paper-actions">
                  <a
                    href="#"
                    onClick={(e) => handlePdfAccess(e, paper, 'view')}
                  >
                    View Research Paper
                  </a>

                  <a
                    href="#"
                    onClick={(e) => handlePdfAccess(e, paper, 'download')}
                  >
                    Download PDF
                  </a>
                </div>
              )}

              {!paper.pdfPath && paper.paperUrl && (
                <div className="paper-actions">
                  <a
                    href={paper.paperUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Research Paper
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

export default Papers
