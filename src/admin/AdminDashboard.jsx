 
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './AdminDashboard.css'

const API_URL = 'http://localhost:5000'

function getRecords(data, key) {
  if (Array.isArray(data)) return data
  if (Array.isArray(data?.[key])) return data[key]
  if (Array.isArray(data?.data)) return data.data
  return []
}

function getDate(record) {
  return record.createdAt || record.updatedAt || record.publicationDate
}

function formatDate(date) {
  return new Date(date).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  })
}

function getActivity(record, type) {
  const created = record.createdAt
    ? new Date(record.createdAt)
    : null

  const updated = record.updatedAt
    ? new Date(record.updatedAt)
    : null

  const activities = []

  if (created && !Number.isNaN(created.getTime())) {
    activities.push({
      date: created,
      title: record.title || 'Untitled',
      type,
      action: type === 'Paper' ? 'Uploaded' : 'Created'
    })
  }

  if (
    updated &&
    !Number.isNaN(updated.getTime()) &&
    created &&
    updated.getTime() - created.getTime() > 1000
  ) {
    activities.push({
      date: updated,
      title: record.title || 'Untitled',
      type,
      action: 'Updated'
    })
  }

  return activities
}

function AdminDashboard() {
  const navigate = useNavigate()

  const token = sessionStorage.getItem('adminToken')
  const username = sessionStorage.getItem('adminUsername')

  const [articles, setArticles] = useState([])
  const [papers, setPapers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().slice(0, 10)
  )
  const [year, setYear] = useState(new Date().getFullYear())

  useEffect(() => {
    if (!token) {
      navigate('/admin/login', { replace: true})
      return
    }

    async function loadDashboard() {
      try {
        setLoading(true)
        setError('')

        const headers = {
          Authorization: `Bearer ${token}`
        }

        const [articleRes, paperRes] = await Promise.all([
          fetch(`${API_URL}/api/articles`, { headers }),
          fetch(`${API_URL}/api/papers`, { headers })
        ])

        if (!articleRes.ok || !paperRes.ok) {
          throw new Error('Could not load dashboard data.')
        }

        const articleData = await articleRes.json()
        const paperData = await paperRes.json()

        setArticles(getRecords(articleData, 'articles'))
        setPapers(getRecords(paperData, 'papers'))
      } catch (err) {
        setError(err.message || 'Something went wrong.')
      } finally {
        setLoading(false)
      }
    }

    loadDashboard()
  }, [token, navigate])

  const activities = useMemo(() => {
    return [
      ...articles.flatMap(item => getActivity(item, 'Article')),
      ...papers.flatMap(item => getActivity(item, 'Paper'))
    ].filter(item => item.date.getFullYear() === year)
      .sort((a, b) => b.date - a.date)
  }, [articles, papers, year])

  const activityByDate = useMemo(() => {
    const map = {}

    activities.forEach(item => {
      const key = [
        item.date.getFullYear(),
        String(item.date.getMonth() + 1).padStart(2, '0'),
        String(item.date.getDate()).padStart(2, '0')
      ].join('-')

      if (!map[key]) map[key] = []
      map[key].push(item)
    })

    return map
  }, [activities])

  const selectedActivities = activityByDate[selectedDate] || []

  const calendar = useMemo(() => {
    const start = new Date(year, 0, 1)
    const end = new Date(year, 11, 31)

    const firstDay = (start.getDay() + 6) % 7
    const totalDays = Math.ceil(
      (firstDay + (end - start) / 86400000 + 1) / 7
    ) * 7

    return Array.from({ length: totalDays }, (_, index) => {
      const date = new Date(year, 0, 1 + index - firstDay)
      const valid = date.getFullYear() === year

      const key = [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, '0'),
        String(date.getDate()).padStart(2, '0')
      ].join('-')

      return {
        key,
        date,
        valid,
        count: valid ? (activityByDate[key]?.length || 0) : 0
      }
    })
  }, [year, activityByDate])

  const maxActivity = Math.max(
    1,
    ...Object.values(activityByDate).map(items => items.length)
  )

  const logout = () => {
    sessionStorage.removeItem('adminToken')
    sessionStorage.removeItem('adminUsername')
    navigate('/admin/login')
  }

  if (!token) return null

  return (
    <main className="research-dashboard">
      <header className="rd-header">
        <div>
          <p className="rd-eyebrow">THE CURIOUS RESEARCHER</p>
          <h1>Dashboard</h1>
          <p>Welcome back, {username || 'Admin'}!</p>
        </div>

        <div className="rd-header-actions">
          <button onClick={() => navigate('/')}>Website</button>
          <button onClick={logout}>Logout</button>
        </div>
      </header>

      {loading ? (
        <p className="rd-message">Loading dashboard...</p>
      ) : error ? (
        <p className="rd-error">{error}</p>
      ) : (
        <>
          <section className="rd-stats">
            <article className="rd-stat-card">
              <span className="rd-stat-icon">▤</span>
              <p>Total Articles</p>
              <h2>{articles.length}</h2>
              <span>Articles saved in MongoDB</span>
            </article>

            <article className="rd-stat-card">
              <span className="rd-stat-icon">▧</span>
              <p>Total Research Papers</p>
              <h2>{papers.length}</h2>
              <span>Research papers saved in MongoDB</span>
            </article>
          </section>

          <section className="rd-section">
            <div className="rd-section-heading">
              <div>
                <h2>Publication Activity</h2>
                <p>Your daily article and paper activity</p>
              </div>

              <select
                value={year}
                onChange={e => {
                  const nextYear = Number(e.target.value)
                  setYear(nextYear)
                  setSelectedDate(`${nextYear}-01-01`)
                }}
              >
                {Array.from(
                  { length: 6 },
                  (_, i) => new Date().getFullYear() - 5 + i
                ).map(y => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>

            <div className="rd-heatmap-wrapper">
              <div className="rd-months">
                {Array.from({ length: 12 }, (_, i) => (
                  <span key={i}>
                    {new Date(year, i, 1).toLocaleString('en', {
                      month: 'short'
                    })}
                  </span>
                ))}
              </div>

              <div className="rd-calendar">
                <div className="rd-weekdays">
                  <span>Mon</span>
                  <span>Tues</span>
                  <span>Wed</span>
                  <span>Thurs</span>
                  <span>Fri</span>
                  <span>Sat</span>
                  <span>Sun</span>
                </div>

                <div className="rd-grid">
                  {calendar.map((day, index) => {
                    const level = day.count === 0
                      ? 0
                      : Math.min(
                          4,
                          Math.ceil(day.count / maxActivity * 4)
                        )

                    return (
                      <button
                        key={day.key}
                        type="button"
                        disabled={!day.valid}
                        className={`rd-day level-${level} ${
                          selectedDate === day.key ? 'selected' : ''
                        }`}
                        title={
                          day.valid
                            ? `${formatDate(day.date)}: ${day.count} activities`
                            : ''
                        }
                        onClick={() => setSelectedDate(day.key)}
                        aria-label={
                          day.valid
                            ? `${formatDate(day.date)}, ${day.count} activities`
                            : 'Outside selected year'
                        }
                      />
                    )
                  })}
                </div>
              </div>
            </div>

            <div className="rd-legend">
              <span>Less</span>
              {[0, 1, 2, 3, 4].map(level => (
                <span key={level} className={`rd-legend-box level-${level}`} />
              ))}
              <span>More</span>
            </div>

            <div className="rd-selected-activity">
              <h3>
                Activity on {formatDate(new Date(`${selectedDate}T12:00:00`))}
              </h3>

              {selectedActivities.length === 0 ? (
                <p>No activity on this date.</p>
              ) : (
                <div className="rd-activity-list">
                  {selectedActivities.map((item, index) => (
                    <article key={`${item.type}-${index}`}>
                      <span className="rd-activity-dot" />
                      <div>
                        <strong>{item.title}</strong>
                        <p>
                          {item.action} {item.type}
                          {' · '}
                          {item.date.toLocaleTimeString('en-IN', {
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </section>

          <section className="rd-section">
            <div className="rd-section-heading">
              <div>
                <h2>Recent Activity</h2>
                <p>Your latest publication updates</p>
              </div>
            </div>

            {activities.length === 0 ? (
              <p className="rd-empty">No activity recorded for {year}.</p>
            ) : (
              <div className="rd-activity-list">
                {activities.slice(0, 8).map((item, index) => (
                  <article key={`${item.type}-${index}`}>
                    <span className="rd-activity-dot" />
                    <div>
                      <strong>{item.title}</strong>
                      <p>
                        {item.action} {item.type} · {formatDate(item.date)}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className="rd-quick-links">
            <button onClick={() => navigate('/admin/articles')}>
              Manage Articles
            </button>
            <button onClick={() => navigate('/admin/papers')}>
              Manage Research Papers
            </button>
          </section>
        </>
      )}
    </main>
  )
}

export default AdminDashboard
