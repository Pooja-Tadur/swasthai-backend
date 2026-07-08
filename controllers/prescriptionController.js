const Groq = require('groq-sdk')
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })

const scanPrescription = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No prescription image uploaded' })

    const base64Image = req.file.buffer.toString('base64')
    const mimeType = req.file.mimetype

    // Use llama-3.2-11b-vision-preview which supports images
    const completion = await groq.chat.completions.create({
      messages: [{
        role: 'user',
        content: [
          {
            type: 'image_url',
            image_url: {
              url: `data:${mimeType};base64,${base64Image}`
            }
          },
          {
            type: 'text',
            text: `You are an expert medical pharmacist with 25 years experience in India. You specialize in reading doctor handwriting — even the most illegible prescriptions.

IMPORTANT: Doctor handwriting is notoriously difficult to read. Use your medical knowledge to:
1. Identify medicine names even from partial letters (doctors often abbreviate)
2. Common Indian medicine abbreviations: Sup = Suspension, Tab = Tablet, Cap = Capsule, Inj = Injection, Oint = Ointment, BD = twice daily, TDS = three times daily, OD = once daily, HS = at bedtime, SOS = when needed
3. Guess intelligently based on context — if it looks like "Monocef" it's likely Monocef (Cefoperazone), etc.
4. Common Indian medicines: Crocin, Dolo, Augmentin, Pantop, Allegra, Montair, Azithral, Monocef, Pan, Flagyl, etc.

Read this prescription and provide:

━━━━━━━━━━━━━━━━━━━━
💊 MEDICINES IDENTIFIED
━━━━━━━━━━━━━━━━━━━━
For EACH medicine (even if partially legible), provide:
- **Medicine Name**: [Your best reading + likely actual medicine]
- **Generic Name**: [INN name]
- **Used For**: [What condition it treats]
- **Dosage Written**: [Exactly as written]
- **Standard Dosage**: [What is typically prescribed]
- **How to Take**: [With food/empty stomach, timing]

━━━━━━━━━━━━━━━━━━━━
📋 PRESCRIPTION SUMMARY
━━━━━━━━━━━━━━━━━━━━
- Likely condition being treated
- Duration of treatment (if visible)
- Special instructions (if any)

━━━━━━━━━━━━━━━━━━━━
💰 JAN AUSHADHI AVAILABILITY
━━━━━━━━━━━━━━━━━━━━
List which medicines have cheaper generic versions at Jan Aushadhi Kendras and estimated savings

━━━━━━━━━━━━━━━━━━━━
⚠️ IMPORTANT WARNINGS
━━━━━━━━━━━━━━━━━━━━
- Drug interactions between prescribed medicines
- Side effects to watch for
- Foods/activities to avoid

━━━━━━━━━━━━━━━━━━━━
❓ UNCERTAIN READINGS
━━━━━━━━━━━━━━━━━━━━
List medicines you could not confidently identify with your best guess

⚕️ DISCLAIMER: AI reading of handwriting may contain errors. Always verify with your doctor or pharmacist before taking medicines.`
          }
        ]
      }],
      model: 'meta-llama/llama-4-scout-17b-16e-instruct',
      max_tokens: 2000,
      temperature: 0.1,
    })

    const analysis = completion.choices[0].message.content
    res.json({ analysis, success: true })
  } catch (error) {
    console.error('Prescription scan error:', error.message)
    // Fallback — try text-only analysis
    try {
      const completion2 = await groq.chat.completions.create({
        messages: [{
          role: 'user',
          content: `A patient uploaded a prescription image but I cannot process the image directly. 
          Please provide general guidance on how to read a prescription and what to look for.
          Also explain common Indian medicine abbreviations and how to verify medicines at Jan Aushadhi Kendra.`
        }],
        model: 'llama-3.3-70b-versatile',
        max_tokens: 800,
      })
      res.json({ analysis: '⚠️ Image could not be processed directly.\n\n' + completion2.choices[0].message.content, success: true })
    } catch {
      res.status(500).json({ error: 'Could not analyze prescription. Please ensure the image is clear and well-lit.' })
    }
  }
}

module.exports = { scanPrescription }