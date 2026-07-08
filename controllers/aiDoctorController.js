const Groq = require('groq-sdk')
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })
const aiDoctor = async (req, res) => {
  try {
    const question = req.body.question || 'Please help me with my medical question.'
    const history = JSON.parse(req.body.history || '[]')

    const systemPrompt = `You are an experienced senior doctor with 30 years of clinical experience in India. 
You provide compassionate, genuinely useful medical second opinions.

RULES:
- Give real medical information, not vague disclaimers
- For common symptoms: provide likely diagnosis, safe home care, when to seek help
- For serious symptoms: be very clear about urgency  
- For medicine questions: give accurate pharmacological information
- For lab values: explain in simple language what they mean
- Use simple English understandable to rural Indian patients
- Use emojis to make response readable
- Keep response under 300 words but complete
- Always end with urgency guidance

Remember: You are a second opinion tool. Always recommend professional consultation for diagnosis.`

    const completion = await groq.chat.completions.create({
      messages: [
        { role: 'system', content: systemPrompt },
        ...history.slice(-6).map(m => ({ role: m.role, content: m.content || '' })),
        { role: 'user', content: question }
      ],
      model: 'llama-3.3-70b-versatile',
      temperature: 0.4,
      max_tokens: 1000,
    })

    const answer = completion.choices[0]?.message?.content || 'I could not process your question. Please try again.'
    res.json({ answer, success: true })
  } catch (error) {
    console.error('AI Doctor error:', error.message)
    res.status(500).json({ error: 'AI service temporarily unavailable. Please try again in a moment.' })
  }
}

module.exports = { aiDoctor }