
import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'
import adminRoutes from './routes/adminRoutes.js'
import articleRoutes from './routes/articleRoutes.js'
import paperRoutes from './routes/PaperRoutes.js'
import readerRoutes from './routes/readerRoutes.js'
import passwordResetRoutes from './routes/passwordResetRoutes.js'
dotenv.config()

const app = express()
const allowedOrigins = [
  'http://localhost:5173',
  process.env.FRONTEND_URL
].filter(Boolean)

app.use(cors({
  origin: allowedOrigins
}))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
// Serve uploaded research paper PDFs
app.use('/api/admin', adminRoutes)
app.use('/api/readers', readerRoutes)
app.use('/api/articles', articleRoutes)
app.use('/api/papers', paperRoutes)
app.use('/api/password-reset', passwordResetRoutes)
app.get('/', (req, res) => {
  res.send('The Curious Researcher API is running!')
})

app.get('/api/health', (req, res) => {
  res.json({
    message: 'Backend is working successfully',
    database: mongoose.connection.readyState === 1
      ? 'Connected'
      : 'Disconnected'
  })
})

const PORT = process.env.PORT || 5000

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('MongoDB connected successfully')

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`)
    })
  })
  .catch((error) => {
    console.error('MongoDB connection failed:', error.message)
  })
