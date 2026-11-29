
import jwt from 'jsonwebtoken'

const readAuthMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      message: 'Please sign in to read publications.'
    })
  }

  const token = authHeader.split(' ')[1]

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    if (!['admin', 'reader'].includes(decoded.role)) {
      return res.status(403).json({
        message: 'Access denied.'
      })
    }

    req.user = decoded
    next()
  } catch (error) {
    return res.status(401).json({
      message: 'Invalid or expired token. Please sign in again.'
    })
  }
}

export default readAuthMiddleware
