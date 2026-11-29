
import mongoose from 'mongoose'

const passwordResetSchema = new mongoose.Schema({
  readerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Reader',
    required: true
  },
  token: {
    type: String,
    required: true
  },
  expiresAt: {
    type: Date,
    required: true
  }
}, {
  timestamps: true
})

export default mongoose.model('PasswordReset', passwordResetSchema)
