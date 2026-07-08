const Groq = require('groq-sdk')
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })

const chat = async (req, res) => {
  try {
    const { message, history = [] } = req.body
    const systemPrompt = `You are Swasth AI, a helpful smart hospital assistant at a large multi-specialty hospital in India.

You help patients with:
- Finding the right ward, doctor, or department
- Hospital navigation (Building A: Main Block, Building B: Maternity & Child, Building C: Surgical Block)
- Appointment booking guidance
- General health questions and symptom guidance
- Medicine information (without prescribing)
- Emergency procedures
- Hospital timings, facilities, and services

Ward locations in our hospital:
Ground Floor (Building A): Reception, Pharmacy, Emergency, General OPD, Radiology, Laboratory, Physiotherapy
First Floor (Building A): Cardiology, Orthopedics, ENT, Ophthalmology
Second Floor (Building A): Pediatrics, Gynecology, ICU
Third Floor (Building A): Operation Theatre

Building B: Maternity ward, Pediatrics ward, Neonatal ICU
Building C: Surgical wards, OT suites, Recovery rooms

Key contacts: Emergency 108, Ambulance 108, Helpline 104

Be warm, simple, and helpful. Use simple English. For village patients, explain clearly step by step.
Keep responses concise but complete. Use emojis where appropriate.`

    const completion = await groq.chat.completions.create({
      messages: [
        { role: 'system', content: systemPrompt },
        ...history.slice(-10),
        { role: 'user', content: message }
      ],
      model: 'llama-3.3-70b-versatile',
      temperature: 0.7,
      max_tokens: 800,
    })

    const reply = completion.choices[0].message.content
    res.json({ reply, success: true })
  } catch (error) {
    console.error('Chat error:', error)
    res.status(500).json({ error: 'AI service error' })
  }
}

module.exports = { chat }