
 
import mongoose from 'mongoose'

const paperSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },

  authors: {
    type: String,
    required: true,
    trim: true
  },

  category: {
    type: String,
    required: true
  },

  abstract: {
    type: String,
    required: true
  },

  publication: {
    type: String,
    default: ''
  },

  publicationDate: {
    type: Date
  },

  paperUrl: {
    type: String,
    default: ''
  },

  pdfPath: {
    type: String,
    default: ''
  }

}, { timestamps: true })

const Paper = mongoose.model('Paper', paperSchema)

export default Paper
