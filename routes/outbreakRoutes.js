const express = require('express')
const router = express.Router()
const Groq = require('groq-sdk')
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })

router.post('/', async (req, res) => {
  try {
    const { data } = req.body
    const completion = await groq.chat.completions.create({
      messages: [{
        role: 'user',
        content: `You are a public health epidemiologist for Andhra Pradesh, India.
Based on this disease surveillance data: ${JSON.stringify(data)}

Provide:
🔴 HIGH RISK PREDICTION (next 30 days)
🟡 MODERATE RISK AREAS
📊 TREND ANALYSIS
💡 RECOMMENDED INTERVENTIONS for district health officials
🏥 RESOURCE ALLOCATION suggestions

Be specific to rural Andhra Pradesh context. Keep response concise.`
      }],
      model: 'llama-3.3-70b-versatile',
      max_tokens: 800, temperature: 0.3,
    })
    res.json({ prediction: completion.choices[0].message.content, success: true })
  } catch (error) {
    res.status(500).json({ error: 'AI service error' })
  }
})

module.exports = router