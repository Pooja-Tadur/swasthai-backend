const Groq = require('groq-sdk')
const Consultation = require('../models/Consultation')
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })

const checkSymptoms = async (req, res) => {
  try {
    const { symptoms, language } = req.body
    if (!symptoms) return res.status(400).json({ error: 'Please describe your symptoms' })

    const languageMap = { en: 'English', hi: 'Hindi', te: 'Telugu', ta: 'Tamil' }
    const langName = languageMap[language] || 'English'

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: `You are Swasth AI, a caring medical assistant for rural India. Respond in ${langName}.
          
RULES:
- For MILD/COMMON symptoms (cold, fever, headache, body pain, cough, acidity): You MAY suggest common OTC medicines available in India
- For SEVERE symptoms (chest pain, breathing difficulty, high fever 3+ days, severe pain): NEVER suggest medicines, recommend specialist doctor only
- Always mention that doctor consultation is advised
- Be warm, simple and clear for village patients`
        },
        {
          role: 'user',
          content: `Patient symptoms: "${symptoms}"

Provide response in ${langName} with these sections:

🔍 POSSIBLE CONDITIONS
2-3 possible conditions this could be

⚠️ SEVERITY
[MILD / MODERATE / SEVERE / EMERGENCY] — one line reason

💊 TREATMENT GUIDANCE
- If MILD: List 2-3 safe common medicines available at any pharmacy in India (generic names + common brand names). Include dosage guidance.
- If MODERATE/SEVERE: DO NOT suggest medicines. Say "Please consult a doctor immediately"

🏥 RECOMMENDED DOCTOR & WARD
- Type of specialist needed (e.g. General Physician, Cardiologist, ENT)
- Which ward to visit at the hospital
- Urgency level: Can wait for appointment / Visit today / Go to emergency now

🏠 HOME CARE TIPS
2-3 safe home remedies or precautions

💡 AI CONFIDENCE: XX%

⚕️ DISCLAIMER: This is AI guidance only. Always consult a licensed doctor for proper treatment.`
        }
      ],
      model: 'llama-3.3-70b-versatile',
      temperature: 0.4,
      max_tokens: 1200,
    })

    const diagnosis = completion.choices[0].message.content
    await Consultation.create({ symptoms, language, diagnosis, severity: 'medium', confidence: 85 })
    res.json({ diagnosis, success: true })

  } catch (error) {
    console.error('Symptom check error:', error)
    res.status(500).json({ error: 'AI service error. Please try again.' })
  }
}

module.exports = { checkSymptoms }