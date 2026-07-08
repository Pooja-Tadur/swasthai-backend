const jwt = require('jsonwebtoken')
const User = require('../models/User')

const registerUser = async (req, res) => {
  try {
    const { name, phone, language, location } = req.body
    const existingUser = await User.findOne({ phone })
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' })
    }
    const user = await User.create({ name, phone, language, location })
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '30d' })
    res.status(201).json({ user, token, success: true })
  } catch (error) {
    res.status(500).json({ error: 'Server error' })
  }
}

const loginUser = async (req, res) => {
  try {
    const { phone } = req.body
    const user = await User.findOne({ phone })
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '30d' })
    res.json({ user, token, success: true })
  } catch (error) {
    res.status(500).json({ error: 'Server error' })
  }
}

module.exports = { registerUser, loginUser }