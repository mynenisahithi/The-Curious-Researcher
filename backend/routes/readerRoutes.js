import { randomInt, createHmac, timingSafeEqual } from 'crypto'
import sendEmail from '../utils/sendEmail.js'
import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import Reader from '../models/Reader.js'

const router = express.Router()

// Reader signup
router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body

    if (!username?.trim() || !email?.trim() || !password) {
      return res.status(400).json({
        message: 'Please provide username, email and password'
      })
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: 'Password must contain at least 8 characters'
      })
    }

    const normalizedEmail = email.trim().toLowerCase()

    const existingReader = await Reader.findOne({
      email: normalizedEmail
    })

    if (existingReader) {
      return res.status(409).json({
        message: 'An account with this email already exists'
      })
    }

    const hashedPassword = await bcrypt.hash(password, 12)

    const reader = await Reader.create({
      username: username.trim(),
      email: normalizedEmail,
      password: hashedPassword
    })

    res.status(201).json({
      message: 'Account created successfully. Please sign in.'
    })
  } catch (error) {
    console.error('Reader signup error:', error.message)

    res.status(500).json({
      message: 'Signup failed'
    })
  }
})

// Reader login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    const reader = await Reader.findOne({
      email: email?.trim().toLowerCase()
    })

    if (!reader || !(await bcrypt.compare(password || '', reader.password))) {
      return res.status(401).json({
        message: 'Invalid email or password'
      })
    }

    const token = jwt.sign(
      {
        id: reader._id,
        role: 'reader'
      },
      process.env.JWT_SECRET,
      {
        expiresIn: '2h'
      }
    )

    res.status(200).json({
      message: 'Login successful',
      token,
      username: reader.username,
      role: 'reader'
    })
  } catch (error) {
    console.error('Reader login error:', error.message)

    res.status(500).json({
      message: 'Login failed'
    })
  }
})

// Send password reset verification code
router.post('/forgot-password', async (req, res) => {
  try {
    const email = req.body.email?.trim().toLowerCase()

    if (!email) {
      return res.status(400).json({
        message: 'Please enter your email address'
      })
    }

    const reader = await Reader.findOne({ email })

    // Use the same response whether the account exists or not
    const successMessage =
      'If an account exists with this email, a verification code has been sent.'

    if (!reader) {
      return res.status(200).json({
        message: successMessage
      })
    }

    const code = randomInt(100000, 1000000).toString()

    const codeHash = createHmac(
      'sha256',
      process.env.JWT_SECRET
    ).update(code).digest('hex')

    reader.resetCodeHash = codeHash
    reader.resetCodeExpires = new Date(Date.now() + 10 * 60 * 1000)

    await reader.save()

    try {
      await sendEmail(
        email,
        'Password Reset - The Curious Researcher',
        `Hello ${reader.username},

Your password reset verification code is: ${code}

This code expires in 10 minutes.

If you did not request this, please ignore this email.

The Curious Researcher`
      )
    } catch (emailError) {
      reader.resetCodeHash = undefined
      reader.resetCodeExpires = undefined
      await reader.save()

      console.error('Reset email error:', emailError.message)

      return res.status(500).json({
        message: 'Unable to send verification email. Please try again later.'
      })
    }

    return res.status(200).json({
      message: successMessage
    })

  } catch (error) {
    console.error('Forgot password error:', error.message)

    res.status(500).json({
      message: 'Password reset request failed'
    })
  }
})

router.post('/reset-password', async (req, res) => {
  try {
    const { email, code, newPassword } = req.body

    if (!email || !code || !newPassword) {
      return res.status(400).json({
        message: 'Please provide email, verification code and new password'
      })
    }

    if (!/^\d{6}$/.test(code)) {
      return res.status(400).json({
        message: 'Invalid verification code'
      })
    }

    if (newPassword.length < 8) {
      return res.status(400).json({
        message: 'Password must contain at least 8 characters'
      })
    }

    const reader = await Reader.findOne({
      email: email.trim().toLowerCase()
    }).select('+resetCodeHash +resetCodeExpires')

    if (!reader || !reader.resetCodeHash || !reader.resetCodeExpires) {
      return res.status(400).json({
        message: 'Invalid or expired verification code'
      })
    }

    if (reader.resetCodeExpires.getTime() < Date.now()) {
      reader.resetCodeHash = undefined
      reader.resetCodeExpires = undefined
      await reader.save()

      return res.status(400).json({
        message: 'Verification code has expired. Request a new code.'
      })
    }

    const submittedHash = createHmac(
      'sha256',
      process.env.JWT_SECRET
    ).update(code).digest()

    const storedHash = Buffer.from(reader.resetCodeHash, 'hex')

    if (
      submittedHash.length !== storedHash.length ||
      !timingSafeEqual(submittedHash, storedHash)
    ) {
      return res.status(400).json({
        message: 'Incorrect verification code'
      })
    }

    reader.password = await bcrypt.hash(newPassword, 12)
    reader.resetCodeHash = undefined
    reader.resetCodeExpires = undefined

    await reader.save()

    return res.status(200).json({
      message: 'Password reset successful. Please sign in with your new password.'
    })

  } catch (error) {
    console.error('Reset password error:', error.message)

    res.status(500).json({
      message: 'Unable to reset password'
    })
  }
})
export default router
