const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true, unique: true },
  language: { type: String, default: 'en' },
  location: { type: String },
  createdAt: { type: Date, default: Date.now }
})

module.exports = mongoose.model('User', userSchema)