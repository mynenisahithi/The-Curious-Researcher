 
import express from 'express'
import path from 'path'
import fs from 'fs'
import Paper from '../models/Paper.js'
import authMiddleware from '../middleware/authMiddleware.js'
import uploadPaper from '../middleware/uploadMiddleware.js'
import readAuthMiddleware from '../middleware/readAuthMiddleware.js'
const router = express.Router()

// Add research paper with PDF upload
router.post(
  '/',
  authMiddleware,
  uploadPaper.single('pdf'),
  async (req, res) => {
    try {
      const {
        title,
        authors,
        category,
        abstract,
        publication,
        publicationDate,
        paperUrl
      } = req.body

      if (!title || !authors || !category || !abstract) {
        return res.status(400).json({
          message: 'Please fill all required fields'
        })
      }

      const paper = new Paper({
        title,
        authors,
        category,
        abstract,
        publication,
        publicationDate: publicationDate || undefined,
        paperUrl,
        pdfPath: req.file
          ? `/uploads/papers/${req.file.filename}`
          : ''
      })

      await paper.save()

      res.status(201).json({
        message: 'Research paper added successfully',
        paper
      })
    } catch (error) {
      if (req.file) {
        fs.unlink(req.file.path, () => {})
      }

      console.error('Add paper error:', error.message)

      res.status(500).json({
        message: 'Failed to add research paper'
      })
    }
  }
)

// Get all research papers
router.get('/', readAuthMiddleware, async (req, res) => {
  try {
    const papers = await Paper.find().sort({ createdAt: -1 })
    res.status(200).json(papers)
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch research papers'
    })
  }
})

// Protected PDF viewing and downloading
router.get('/:id/pdf', readAuthMiddleware, async (req, res) => {
  try {
    const paper = await Paper.findById(req.params.id)

    if (!paper) {
      return res.status(404).json({
        message: 'Research paper not found'
      })
    }

    if (!paper.pdfPath || !paper.pdfPath.startsWith('/uploads/papers/')) {
      return res.status(404).json({
        message: 'PDF not found'
      })
    }

    const fileName = path.basename(paper.pdfPath)
    const filePath = path.resolve(
      process.cwd(),
      'uploads',
      'papers',
      fileName
    )

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        message: 'PDF file does not exist'
      })
    }

    const download = req.query.download === '1'

    res.setHeader('Content-Type', 'application/pdf')
    res.setHeader(
      'Content-Disposition',
      `${download ? 'attachment' : 'inline'}; filename="${fileName}"`
    )

    res.sendFile(filePath, (error) => {
      if (error && !res.headersSent) {
        res.status(500).json({
          message: 'Unable to open PDF'
        })
      }
    })
  } catch (error) {
    console.error('PDF access error:', error.message)

    res.status(500).json({
      message: 'Failed to access PDF'
    })
  }
})

// Delete research paper and its PDF
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const paper = await Paper.findByIdAndDelete(req.params.id)

    if (!paper) {
      return res.status(404).json({
        message: 'Research paper not found'
      })
    }

    if (paper.pdfPath) {
      const filePath = path.join(
        process.cwd(),
        paper.pdfPath.replace(/^\/uploads\//, 'uploads/')
      )

      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath)
      }
    }

    res.status(200).json({
      message: 'Research paper deleted successfully'
    })
  } catch (error) {
    res.status(500).json({
      message: 'Failed to delete research paper'
    })
  }
})

// Update research paper
router.put(
  '/:id',
  authMiddleware,
  uploadPaper.single('pdf'),
  async (req, res) => {
    try {
      const {
        title,
        authors,
        category,
        abstract,
        publication,
        publicationDate,
        paperUrl
      } = req.body

      if (!title || !authors || !category || !abstract) {
        return res.status(400).json({
          message: 'Please fill all required fields'
        })
      }

      const paper = await Paper.findById(req.params.id)

      if (!paper) {
        return res.status(404).json({
          message: 'Research paper not found'
        })
      }

      const oldPdfPath = paper.pdfPath

      Object.assign(paper, {
        title,
        authors,
        category,
        abstract,
        publication,
        publicationDate: publicationDate || undefined,
        paperUrl
      })

      if (req.file) {
        paper.pdfPath = `/uploads/papers/${req.file.filename}`
      }

      await paper.save()

      // Remove previous PDF after successful update
      if (req.file && oldPdfPath) {
        const oldFilePath = path.join(
          process.cwd(),
          oldPdfPath.replace(/^\/uploads\//, 'uploads/')
        )

        if (fs.existsSync(oldFilePath)) {
          fs.unlinkSync(oldFilePath)
        }
      }

      res.status(200).json({
        message: 'Research paper updated successfully',
        paper
      })
    } catch (error) {
      if (req.file) {
        fs.unlink(req.file.path, () => {})
      }

      console.error('Update paper error:', error.message)

      res.status(500).json({
        message: 'Failed to update research paper'
      })
    }
  }
)

export default router
