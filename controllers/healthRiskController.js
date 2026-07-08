const Groq = require('groq-sdk')
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })

const assessRisk = async (req, res) => {
  try {
    const { age, gender, weight, height, smoking, alcohol, exercise, diabetes, bp, family, stress, diet } = req.body

    const bmi = weight && height ? (weight / ((height / 100) ** 2)).toFixed(1) : 'unknown'

    const completion = await groq.chat.completions.create({
      messages: [{
        role: 'system',
        content: 'You are a preventive healthcare specialist in India. Provide personalized, accurate health risk assessments based on patient data.'
      }, {
        role: 'user',
        content: `Analyze health risks for this patient:
Age: ${age} years | Gender: ${gender} | BMI: ${bmi} (Weight: ${weight}kg, Height: ${height}cm)
Diabetes: ${diabetes} | Blood Pressure: ${bp} | Family history of illness: ${family}
Smoking: ${smoking} | Alcohol: ${alcohol} | Exercise: ${exercise} | Stress: ${stress} | Diet: ${diet}

Provide a comprehensive health risk assessment with these sections:

📊 OVERALL HEALTH SCORE: X/100

🔴 HIGH RISK CONDITIONS (immediate attention needed)
🟡 MODERATE RISK CONDITIONS (monitor and prevent)
🟢 LOW RISK / POSITIVE FACTORS

💪 BMI ANALYSIS
[Analyze BMI: ${bmi} and what it means]

🎯 TOP 5 PERSONALIZED RECOMMENDATIONS
1. [Most important action for this specific patient]
2. ...
3. ...
4. ...
5. ...

🏥 RECOMMENDED HEALTH SCREENINGS
[Based on age, gender and risk factors — list specific tests with frequency]

📅 FOLLOW-UP
[When to visit a doctor and which specialist]

⚕️ This assessment is for educational purposes only. Consult a doctor for medical advice.`
      }],
      model: 'llama-3.3-70b-versatile',
      temperature: 0.3,
      max_tokens: 1500,
    })

    const assessment = completion.choices[0].message.content
    res.json({ assessment, success: true })
  } catch (error) {
    console.error('Health risk error:', error)
    res.status(500).json({ error: 'AI service error' })
  }
}

module.exports = { assessRisk }