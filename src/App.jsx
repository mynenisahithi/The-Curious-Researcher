 
import { Routes, Route, Link, Navigate } from 'react-router-dom'

import Home from './pages/Home'
import Articles from './pages/Articles'
import Papers from './pages/Papers'
import About from './pages/About'
import Contact from './pages/Contact'
import ArticleDetails from './pages/ArticleDetails'
import ReaderSignup from './pages/ReaderSignup'
import ReaderLogin from './pages/ReaderLogin'
import ReaderResetPassword from './pages/ReaderResetPassword'

import AdminLogin from './admin/AdminLogin'
import AdminDashboard from './admin/AdminDashboard'
import ArticleManagement from './admin/ArticleManagement'
import AddArticle from './admin/AddArticle'
import AddPaper from './admin/AddPaper'
import PaperManagement from './admin/PaperManagement'
import EditPaper from './admin/EditPaper'

import './App.css'

// Protect admin pages
function AdminRoute({ children }) {
  const adminToken = sessionStorage.getItem('adminToken')

  if (!adminToken) {
    return <Navigate to="/admin/login" replace />
  }

  return children
}

function App() {
  return (
    <div className="website">

      <header className="navbar">
        <Link className="logo" to="/">
          <span className="logo-icon">CR</span>
          <span>The Curious Researcher</span>
        </Link>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/articles">Articles</Link>
          <Link to="/papers">Research Papers</Link>
          <Link to="/about">About</Link>
          <Link to="/admin/dashboard">Dashboard</Link>
        </nav>

        <Link className="contact-btn" to="/contact">
          Contact
        </Link>
      </header>

      <main>
        <Routes>

          {/* Website Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/articles" element={<Articles />} />
          <Route path="/papers" element={<Papers />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/articles/:id" element={<ArticleDetails />} />

          {/* Reader Authentication */}
          <Route path="/reader/signup" element={<ReaderSignup />} />
          <Route path="/reader/login" element={<ReaderLogin />} />
          <Route
            path="/reader/reset-password"
            element={<ReaderResetPassword />}
          />

          {/* Admin Authentication */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Protected Admin Pages */}
          <Route
            path="/admin/dashboard"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />

          <Route
            path="/admin/articles"
            element={
              <AdminRoute>
                <ArticleManagement />
              </AdminRoute>
            }
          />

          <Route
            path="/admin/articles/add"
            element={
              <AdminRoute>
                <AddArticle />
              </AdminRoute>
            }
          />

          <Route
            path="/admin/papers"
            element={
              <AdminRoute>
                <PaperManagement />
              </AdminRoute>
            }
          />

          <Route
            path="/admin/papers/add"
            element={
              <AdminRoute>
                <AddPaper />
              </AdminRoute>
            }
          />

          <Route
            path="/admin/papers/edit/:id"
            element={
              <AdminRoute>
                <EditPaper />
              </AdminRoute>
            }
          />

        </Routes>
      </main>

      <footer>
        <div>
          <h2>The Curious Researcher</h2>
          <p>Question. Investigate. Discover.</p>
          <Link to="/admin/login">Admin Login</Link>
        </div>

        <p>© 2026 The Curious Researcher. All rights reserved.</p>
      </footer>

    </div>
  )
}

export default App

