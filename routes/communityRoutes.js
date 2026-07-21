const express = require('express')
const router = express.Router()
const Groq = require('groq-sdk')
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })

router.post('/', async (req, res) => {
  try {
    const { type, details, location, severity } = req.body
    const completion = await groq.chat.completions.create({
      messages: [{
        role: 'user',
        content: `You are a public health advisor for rural India.
A community health worker (ASHA/ANM) has reported:
Type: ${type}
Location: ${location}
Details: ${details}
Severity: ${severity}

Provide brief, practical guidance (3-4 points) on immediate actions to take.
Be specific to Indian rural healthcare context. Keep it under 150 words.`
      }],
      model: 'llama-3.3-70b-versatile',
      max_tokens: 300, temperature: 0.4,
    })
    res.json({ guidance: completion.choices[0].message.content, success: true })
  } catch (error) {
    res.status(500).json({ error: 'AI service error' })
  }
})

module.exports = router