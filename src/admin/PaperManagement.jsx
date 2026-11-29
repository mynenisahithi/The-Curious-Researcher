 
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function PaperManagement() {
  const navigate = useNavigate()

  const [papers, setPapers] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')

  const token = sessionStorage.getItem('adminToken')

  useEffect(() => {
    if (!token) {
      navigate('/admin/login')
      return
    }

    fetchPapers()
  }, [])

const fetchPapers = async () => {
  try {
    const response = await fetch(
      'http://localhost:5000/api/papers',
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(
        data.message || 'Unable to load research papers'
      )
    }

    setPapers(
      Array.isArray(data)
        ? data
        : data.papers || data.data || []
    )

    setMessage('')
} catch (error) {
    setMessage(error.message)
  } finally {
    setLoading(false)
  }
}


  const deletePaper = async (id) => {
    if (!window.confirm('Are you sure you want to delete this research paper?')) {
      return
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/papers/${id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Delete failed')
      }

      setPapers((previous) =>
        previous.filter((paper) => paper._id !== id)
      )

      setMessage('Research paper deleted successfully.')
    } catch (error) {
      setMessage(error.message)
    }
  }

  return (
    <div className="admin-dashboard paper-management-page">

      <h1>Manage Research Papers</h1>

      <div className="paper-management-actions">
        <button onClick={() => navigate('/admin/dashboard')}>
          Back to Dashboard
        </button>

        <button onClick={() => navigate('/admin/papers/add')}>
          + Add Research Paper
        </button>
      </div>

      {message && (
        <p className="paper-management-message">
          {message}
        </p>
      )}

      {loading ? (
        <p>Loading research papers...</p>
      ) : papers.length === 0 ? (
        <p>No research papers found. Add your first paper!</p>
      ) : (
        <div className="article-list">

          {papers.map((paper) => {
            const pdfUrl = paper.pdfPath
              ? paper.pdfPath.startsWith('http')
                ? paper.pdfPath
                : `http://localhost:5000${paper.pdfPath.startsWith('/') ? '' : '/'}${paper.pdfPath}`
              : paper.paperUrl

            return (
              <div className="dashboard-card" key={paper._id}>

                <h3>{paper.title}</h3>

                <p>Authors: {paper.authors}</p>

                <p>Category: {paper.category}</p>

                {paper.publication && (
                  <p>Publication: {paper.publication}</p>
                )}

                {paper.publicationDate && (
                  <p>
                    Publication Date:{' '}
                    {new Date(
                      paper.publicationDate
                    ).toLocaleDateString('en-IN')}
                  </p>
                )}

                <p>{paper.abstract}</p>

                {/* All Four Action Buttons in One Line */}

                <div className="paper-all-actions">

                  {pdfUrl && (
                    <>
                      <a
                        href={pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View Research Paper
                      </a>

                      <a
                        href={pdfUrl}
                        download
                      >
                        Download PDF
                      </a>
                    </>
                  )}

                  <button
                    className="paper-edit-btn"
                    onClick={() =>
                      navigate(`/admin/papers/edit/${paper._id}`)
                    }
                  >
                    Edit Paper
                  </button>

                  <button
                    className="paper-delete-btn"
                    onClick={() => deletePaper(paper._id)}
                  >
                    Delete Paper
                  </button>

                </div>

              </div>
            )
          })}

        </div>
      )}

    </div>
  )
}

export default PaperManagement
