
import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import Admin from '../models/Admin.js'

const router = express.Router()

// Create the first admin account
router.post('/register', async (req, res) => {
  try {
    const { username, email, password, setupKey } = req.body

    if (
      !process.env.ADMIN_SETUP_KEY ||
      setupKey !== process.env.ADMIN_SETUP_KEY
    ) {
      return res.status(403).json({
        message: 'Invalid setup key'
      })
    }

    if (!username || !email || !password || password.length < 12) {
      return res.status(400).json({
        message: 'Provide all fields and a password of at least 12 characters'
      })
    }

    if (await Admin.countDocuments() > 0) {
      return res.status(403).json({
        message: 'Admin registration is closed'
      })
    }

    const hashedPassword = await bcrypt.hash(password, 12)

    const admin = await Admin.create({
      username,
      email,
      password: hashedPassword
    })

    res.status(201).json({
      message: 'Admin account created',
      username: admin.username
    })
  } catch (error) {
    console.error('Admin registration error:', error)

    res.status(500).json({
      message: 'Registration failed'
    })
  }
})

// Admin login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    const admin = await Admin.findOne({
      email: email?.toLowerCase()
    })

    if (
      !admin ||
      !(await bcrypt.compare(password || '', admin.password))
    ) {
      return res.status(401).json({
        message: 'Invalid email or password'
      })
    }

    const token = jwt.sign(
      { id: admin._id, role: admin.role },
      process.env.JWT_SECRET,
      { expiresIn: '2h' }
    )

    res.json({
      message: 'Login successful',
      token,
      username: admin.username
    })
  } catch (error) {
    console.error('Admin login error:', error)

    res.status(500).json({
      message: 'Login failed'
    })
  }
})

export default router
