
import mongoose from 'mongoose'

const readerSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    trim: true
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },

  password: {
    type: String,
    required: true
  },

  role: {
    type: String,
    default: 'reader',
    immutable: true
  },
  resetCodeHash: {
    type: String,
    select: false
  },

  resetCodeExpires: {
    type: Date,
    select: false
  }
}, {
  timestamps: true
})

const Reader = mongoose.model('Reader', readerSchema)

export default Reader
