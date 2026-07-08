const Groq = require('groq-sdk')
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })

const searchMedicine = async (req, res) => {
  try {
    const { medicine } = req.body
    if (!medicine) return res.status(400).json({ error: 'Please enter a medicine name' })

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: `You are a verified senior pharmacist with 20 years experience in India. 
Provide ONLY accurate, real pharmaceutical information based on actual Indian drug market.
Never invent medicine names. Only mention medicines that genuinely exist in India.
Always include Jan Aushadhi availability as it is crucial for rural/poor patients.`
        },
        {
          role: 'user',
          content: `Provide complete accurate information about: "${medicine}"

Format your response EXACTLY like this:

━━━━━━━━━━━━━━━━━━━━
💊 MEDICINE INFORMATION
━━━━━━━━━━━━━━━━━━━━

📌 GENERIC NAME (INN)
[Real international non-proprietary name]

🏷️ BRAND NAMES IN INDIA
[List real brand names available in India with manufacturer]

🎯 APPROVED USES
[Real approved medical uses only]

━━━━━━━━━━━━━━━━━━━━
💰 AFFORDABLE ALTERNATIVES
━━━━━━━━━━━━━━━━━━━━

[List 3-4 REAL generic alternatives with approximate price in INR]
- [Medicine name] — ₹[price range] — Available at Jan Aushadhi: Yes/No

🏥 JAN AUSHADHI KENDRA
Pradhan Mantri Bhartiya Janaushadhi Pariyojana stores offer this medicine at 50-90% less price.
Find nearest store: 1800-180-8080 (toll free)

━━━━━━━━━━━━━━━━━━━━
⚠️ SAFETY INFORMATION
━━━━━━━━━━━━━━━━━━━━

🚫 DO NOT TAKE IF:
[Real contraindications]

⚡ COMMON SIDE EFFECTS:
[Real common side effects]

💊 USUAL ADULT DOSE:
[Standard dosage — always say "as prescribed by doctor"]

📋 PRESCRIPTION STATUS IN INDIA:
[Schedule H / H1 / OTC / X — real schedule]

━━━━━━━━━━━━━━━━━━━━
⚕️ IMPORTANT DISCLAIMER
━━━━━━━━━━━━━━━━━━━━
Self-medication is dangerous. Always consult a registered doctor or pharmacist before taking any medicine. This information is for educational purposes only.`
        }
      ],
      model: 'llama-3.3-70b-versatile',
      temperature: 0.1,
      max_tokens: 1500,
    })

    const substitutes = completion.choices[0].message.content
    res.json({ substitutes, success: true })

  } catch (error) {
    console.error('Medicine search error:', error)
    res.status(500).json({ error: 'AI service error. Please try again.' })
  }
}

module.exports = { searchMedicine }