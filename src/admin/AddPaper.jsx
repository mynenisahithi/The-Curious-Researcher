 
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function AddPaper() {
  const navigate = useNavigate()
  const token = sessionStorage.getItem('adminToken')

  const [form, setForm] = useState({
    title: '',
    authors: '',
    category: '',
    abstract: '',
    publication: '',
    publicationDate: '',
    paperUrl: ''
  })

  const [pdf, setPdf] = useState(null)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!token) navigate('/admin/login')
  }, [token, navigate])

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handlePdfChange = (e) => {
    const file = e.target.files[0]

    if (!file) {
      setPdf(null)
      return
    }

    if (
      file.type !== 'application/pdf' ||
      !file.name.toLowerCase().endsWith('.pdf')
    ) {
      setMessage('Please select a PDF file.')
      e.target.value = ''
      setPdf(null)
      return
    }

    if (file.size > 20 * 1024 * 1024) {
      setMessage('PDF must be smaller than 20 MB.')
      e.target.value = ''
      setPdf(null)
      return
    }

    setMessage('')
    setPdf(file)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const formData = new FormData()

      Object.entries(form).forEach(([key, value]) => {
        formData.append(key, value)
      })

      if (pdf) {
        formData.append('pdf', pdf)
      }

      const response = await fetch(
        'http://localhost:5000/api/papers',
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`
          },
          body: formData
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to upload paper')
      }

      setMessage('Research paper added successfully!')

      setTimeout(() => {
        navigate('/admin/papers')
      }, 1200)
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  if (!token) return null

  return (
    <div className="admin-dashboard">
      <div className="paper-form-container">

        <h1>Add Research Paper</h1>

        <p className="paper-form-description">
          Add research details and upload the original PDF document
          to make it available on The Curious Researcher.
        </p>

        {message && (
          <p className="paper-form-message">
            {message}
          </p>
        )}

        <form className="paper-form" onSubmit={handleSubmit}>

          <div className="paper-form-group">
            <label>Research Paper Title *</label>
            <input
              type="text"
              name="title"
              placeholder="Enter research paper title"
              value={form.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="paper-form-group">
            <label>Authors *</label>
            <input
              type="text"
              name="authors"
              placeholder="Enter author names"
              value={form.authors}
              onChange={handleChange}
              required
            />
          </div>

          <div className="paper-form-group">
            <label>Research Category *</label>
            <input
              type="text"
              name="category"
              placeholder="Example: Artificial Intelligence"
              value={form.category}
              onChange={handleChange}
              required
            />
          </div>

          <div className="paper-form-group">
            <label>Research Abstract *</label>
            <textarea
              name="abstract"
              placeholder="Write a short summary of the research paper"
              value={form.abstract}
              onChange={handleChange}
              rows="6"
              required
            />
          </div>

          <div className="paper-form-group">
            <label>Journal or Conference Name</label>
            <input
              type="text"
              name="publication"
              placeholder="Enter journal or conference name"
              value={form.publication}
              onChange={handleChange}
            />
          </div>

          <div className="paper-form-group">
            <label>Publication Date</label>
            <input
              type="date"
              name="publicationDate"
              value={form.publicationDate}
              onChange={handleChange}
            />
          </div>

          <div className="paper-form-group">
            <label>External Research Paper URL</label>
            <input
              type="url"
              name="paperUrl"
              placeholder="https://example.com/research-paper"
              value={form.paperUrl}
              onChange={handleChange}
            />
            <small>Optional: Add an external link if available.</small>
          </div>

          <div className="paper-form-group">
            <label>Upload Research Paper (PDF)</label>
            <input
              type="file"
              accept=".pdf,application/pdf"
              onChange={handlePdfChange}
            />
            <small>PDF format only. Maximum file size: 20 MB.</small>

            {pdf && (
              <small>
                Selected file: {pdf.name}
              </small>
            )}
          </div>

          <div className="paper-form-actions">
            <button
              type="submit"
              className="paper-form-submit"
              disabled={loading}
            >
              {loading ? 'Uploading...' : 'Save Research Paper'}
            </button>

            <button
              type="button"
              className="paper-form-cancel"
              onClick={() => navigate('/admin/papers')}
            >
              Cancel
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}

export default AddPaper
