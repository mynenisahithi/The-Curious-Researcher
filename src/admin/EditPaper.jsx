 
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

function EditPaper() {
  const { id } = useParams()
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
  const [existingPdf, setExistingPdf] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!token) {
      navigate('/admin/login')
      return
    }

    const fetchPaper = async () => {
      try {
        const response = await fetch(
          'http://localhost:5000/api/papers'
        )

        const papers = await response.json()

        if (!response.ok) {
          throw new Error('Failed to load paper')
        }

        const paper = papers.find((item) => item._id === id)

        if (!paper) {
          throw new Error('Research paper not found')
        }

        setForm({
          title: paper.title || '',
          authors: paper.authors || '',
          category: paper.category || '',
          abstract: paper.abstract || '',
          publication: paper.publication || '',
          publicationDate: paper.publicationDate
            ? paper.publicationDate.slice(0, 10)
            : '',
          paperUrl: paper.paperUrl || ''
        })

        setExistingPdf(paper.pdfPath || '')
      } catch (error) {
        setMessage(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchPaper()
  }, [id, token, navigate])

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
    setSaving(true)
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
        `http://localhost:5000/api/papers/${id}`,
        {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${token}`
          },
          body: formData
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Update failed')
      }

      setMessage('Research paper updated successfully!')

      setTimeout(() => {
        navigate('/admin/papers')
      }, 1200)
    } catch (error) {
      setMessage(error.message)
    } finally {
      setSaving(false)
    }
  }

  if (!token) return null

  if (loading) {
    return <p>Loading research paper...</p>
  }

  return (
    <div className="admin-dashboard">
      <h1>Edit Research Paper</h1>

      {message && <p>{message}</p>}

      <form className="admin-form" onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Research Paper Title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <input
          name="authors"
          placeholder="Authors"
          value={form.authors}
          onChange={handleChange}
          required
        />

        <input
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
          required
        />

        <textarea
          name="abstract"
          placeholder="Research Abstract"
          value={form.abstract}
          onChange={handleChange}
          rows="5"
          required
        />

        <input
          name="publication"
          placeholder="Journal or Conference Name"
          value={form.publication}
          onChange={handleChange}
        />

        <label>Publication Date</label>

        <input
          type="date"
          name="publicationDate"
          value={form.publicationDate}
          onChange={handleChange}
        />

        <input
          type="url"
          name="paperUrl"
          placeholder="External Paper URL (optional)"
          value={form.paperUrl}
          onChange={handleChange}
        />

        <label>Current PDF</label>

        {existingPdf ? (
          <a
            href={`http://localhost:5000${existingPdf}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            View Current PDF
          </a>
        ) : (
          <p>No PDF uploaded yet.</p>
        )}

        <label>Replace PDF (optional)</label>

        <input
          type="file"
          accept=".pdf,application/pdf"
          onChange={handlePdfChange}
        />

        {pdf && <p>New file: {pdf.name}</p>}

        <button type="submit" disabled={saving}>
          {saving ? 'Updating...' : 'Update Research Paper'}
        </button>

        <button
          type="button"
          onClick={() => navigate('/admin/papers')}
        >
          Cancel
        </button>
      </form>
    </div>
  )
}

export default EditPaper
