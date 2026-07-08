const mongoose = require('mongoose')

const consultationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  symptoms: { type: String, required: true },
  language: { type: String, default: 'en' },
  diagnosis: { type: String },
  severity: { type: String, enum: ['low', 'medium', 'high', 'emergency'] },
  confidence: { type: Number },
  createdAt: { type: Date, default: Date.now }
})

module.exports = mongoose.model('Consultation', consultationSchema)