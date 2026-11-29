
import express from 'express'
import crypto from 'crypto'
import bcrypt from 'bcryptjs'
import Reader from '../models/Reader.js'
import PasswordReset from '../models/PasswordReset.js'

const router = express.Router()

// Request password reset
router.post('/request', async (req, res) => {
  try {
    const { email } = req.body

    if (!email) {
      return res.status(400).json({
        message: 'Email is required'
      })
    }

    const reader = await Reader.findOne({
      email: email.toLowerCase().trim()
    })

    // Use the same response whether the account exists or not
    if (!reader) {
      return res.json({
        message: 'If the account exists, a reset link will be sent.'
      })
    }

    await PasswordReset.deleteMany({
      readerId: reader._id
    })

    const token = crypto.randomBytes(32).toString('hex')

    await PasswordReset.create({
      readerId: reader._id,
      token: crypto.createHash('sha256').update(token).digest('hex'),
      expiresAt: new Date(Date.now() + 15 * 60 * 1000)
    })

    // Temporary development link; email delivery will be added next
    const resetLink = `http://localhost:5173/reader/reset-password?token=${token}`

    console.log('Password reset link:', resetLink)

    res.json({
      message: 'If the account exists, a reset link will be sent.'
    })
  } catch (error) {
    res.status(500).json({
      message: 'Unable to process password reset request'
    })
  }
})

// Reset password
router.post('/reset', async (req, res) => {
  try {
    const { token, password } = req.body

    if (!token || !password || password.length < 8) {
      return res.status(400).json({
        message: 'A valid token and password of at least 8 characters are required'
      })
    }

    const hashedToken = crypto
      .createHash('sha256')
      .update(token)
      .digest('hex')

    const resetRequest = await PasswordReset.findOne({
      token: hashedToken,
      expiresAt: { $gt: new Date() }
    })

    if (!resetRequest) {
      return res.status(400).json({
        message: 'Reset link is invalid or expired'
      })
    }

    const reader = await Reader.findById(resetRequest.readerId)

    if (!reader) {
      return res.status(400).json({
        message: 'Reader account not found'
      })
    }

    reader.password = await bcrypt.hash(password, 10)
    await reader.save()

    await PasswordReset.deleteMany({
      readerId: reader._id
    })

    res.json({
      message: 'Password reset successful. Please sign in.'
    })
  } catch (error) {
    res.status(500).json({
      message: 'Unable to reset password'
    })
  }
})

export default router
