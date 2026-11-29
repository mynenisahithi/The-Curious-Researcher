
import multer from 'multer'
import path from 'path'
import { randomUUID } from 'crypto'

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/papers/')
  },

  filename: (req, file, cb) => {
    cb(null, `${randomUUID()}${path.extname(file.originalname).toLowerCase()}`)
  }
})

const fileFilter = (req, file, cb) => {
  const extension = path.extname(file.originalname).toLowerCase()

  if (file.mimetype === 'application/pdf' && extension === '.pdf') {
    cb(null, true)
  } else {
    cb(new Error('Only PDF files are allowed'))
  }
}

const uploadPaper = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 20 * 1024 * 1024
  }
})

export default uploadPaper
