const Groq = require('groq-sdk')
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })

const analyzeVitals = async (req, res) => {
  try {
    const { heartRate, bp, sugar, temp, spo2, weight } = req.body

    const completion = await groq.chat.completions.create({
      messages: [{
        role: 'system',
        content: 'You are a clinical physician analyzing patient vitals. Provide accurate, clear analysis.'
      }, {
        role: 'user',
        content: `Analyze these patient vitals:
Heart Rate: ${heartRate || 'not provided'} bpm (Normal: 60-100)
Blood Pressure: ${bp || 'not provided'} mmHg (Normal: 120/80)
Blood Sugar: ${sugar || 'not provided'} mg/dL (Normal: 70-140)
Temperature: ${temp || 'not provided'} °F (Normal: 97-99)
SpO2: ${spo2 || 'not provided'} % (Normal: 95-100)
Weight: ${weight || 'not provided'} kg

Provide:
🔴 CRITICAL ALERTS (if any readings are dangerous)
🟡 BORDERLINE READINGS (need monitoring)
🟢 NORMAL READINGS

📊 OVERALL HEALTH STATUS: [Excellent/Good/Fair/Poor/Critical]

💡 IMMEDIATE ACTIONS NEEDED
[What the patient should do right now based on these readings]

🏥 WHEN TO SEE A DOCTOR
[Urgency: Right now / Today / This week / Routine checkup]

⚕️ These vitals should be interpreted by a qualified doctor for proper medical advice.`
      }],
      model: 'llama-3.3-70b-versatile',
      temperature: 0.2,
      max_tokens: 800,
    })

    res.json({ analysis: completion.choices[0].message.content, success: true })
  } catch (error) {
    res.status(500).json({ error: 'AI service error' })
  }
}

module.exports = { analyzeVitals }