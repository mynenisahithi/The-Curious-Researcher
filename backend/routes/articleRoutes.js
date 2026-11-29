
import express from 'express'
import Article from '../models/Article.js'
import authMiddleware from '../middleware/authMiddleware.js'
import readAuthMiddleware from '../middleware/readAuthMiddleware.js'
const router = express.Router()

// Add a new article
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { title, category, description, content } = req.body

    if (!title || !category || !description || !content) {
      return res.status(400).json({
        message: 'All fields are required'
      })
    }

    const article = new Article({
      title,
      category,
      description,
      content
    })

    await article.save()

    res.status(201).json({
      message: 'Article added successfully',
      article
    })
  } catch (error) {
    console.error('Add article error:', error.message)

    res.status(500).json({
      message: 'Failed to add article'
    })
  }
})

// Get all articles
router.get('/', readAuthMiddleware, async (req, res) => {
  try {
    const articles = await Article.find().sort({ createdAt: -1 })

    res.status(200).json(articles)
  } catch (error) {
    console.error('Fetch articles error:', error.message)

    res.status(500).json({
      message: 'Failed to fetch articles'
    })
  }
})
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const article = await Article.findByIdAndDelete(req.params.id)

    if (!article) {
      return res.status(404).json({
        message: 'Article not found'
      })
    }

    res.status(200).json({
      message: 'Article deleted successfully'
    })
  } catch (error) {
    console.error('Delete article error:', error.message)

    res.status(500).json({
      message: 'Failed to delete article'
    })
  }
})

router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { title, category, description, content } = req.body

    if (!title || !category || !description || !content) {
      return res.status(400).json({
        message: 'All fields are required'
      })
    }

    const article = await Article.findByIdAndUpdate(
      req.params.id,
      { title, category, description, content },
      { new: true, runValidators: true }
    )

    if (!article) {
      return res.status(404).json({
        message: 'Article not found'
      })
    }

    res.status(200).json({
      message: 'Article updated successfully',
      article
    })
  } catch (error) {
    console.error('Update article error:', error.message)

    res.status(500).json({
      message: 'Failed to update article'
    })
  }
})

export default router
