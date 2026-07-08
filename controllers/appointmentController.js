const Appointment = require('../models/Appointment')
const Groq = require('groq-sdk')
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })

const doctors = [
  { id: 1, name: 'Dr. Anjali Sharma', specialization: 'Cardiologist', ward: 'Cardiology (Heart)', floor: 'First Floor', wing: 'B' },
  { id: 2, name: 'Dr. Rohan Reddy', specialization: 'Orthopedic Surgeon', ward: 'Orthopedics', floor: 'First Floor', wing: 'A' },
  { id: 3, name: 'Dr. Priya Nair', specialization: 'Gynecologist', ward: 'Gynecology & Maternity', floor: 'Second Floor', wing: 'D' },
  { id: 4, name: 'Dr. Arun Kumar', specialization: 'Pediatrician', ward: 'Pediatrics', floor: 'Second Floor', wing: 'C' },
  { id: 5, name: 'Dr. Sita Devi', specialization: 'General Physician', ward: 'General Medicine', floor: 'Ground Floor', wing: 'B' },
  { id: 6, name: 'Dr. Vijay Rao', specialization: 'ENT Specialist', ward: 'ENT', floor: 'First Floor', wing: 'C' },
  { id: 7, name: 'Dr. Meena Krishnan', specialization: 'Ophthalmologist', ward: 'Ophthalmology', floor: 'First Floor', wing: 'D' },
  { id: 8, name: 'Dr. Suresh Babu', specialization: 'General Surgeon', ward: 'Surgery', floor: 'Third Floor', wing: 'A' },
]

const getRecommendedDoctor = async (req, res) => {
  try {
    const { symptoms } = req.body
    const completion = await groq.chat.completions.create({
      messages: [{
        role: 'user',
        content: `Patient has these symptoms: "${symptoms}". 
From this list of specialists, which one should they see?
${doctors.map(d => `${d.id}. ${d.specialization}`).join('\n')}
Reply with ONLY the number (1-8) of the best specialist. Nothing else.`
      }],
      model: 'llama-3.3-70b-versatile',
      max_tokens: 5,
    })
    const doctorId = parseInt(completion.choices[0].message.content.trim())
    const doctor = doctors.find(d => d.id === doctorId) || doctors[4]
    res.json({ doctor, success: true })
  } catch (error) {
    res.json({ doctor: doctors[4], success: true })
  }
}

const bookAppointment = async (req, res) => {
  try {
    const { patientName, patientPhone, doctorId, doctorName, specialization, ward, floor, date, timeSlot, symptoms } = req.body
    const count = await Appointment.countDocuments({ doctorId, date })
    const tokenNumber = count + 1
    const appointment = await Appointment.create({
      patientName, patientPhone, doctorId, doctorName,
      specialization, ward, floor: floor || 'Ground Floor',
      date, timeSlot, symptoms, tokenNumber
    })
    res.status(201).json({ appointment, tokenNumber, success: true })
  } catch (error) {
    console.error('Booking error:', error)
    res.status(500).json({ error: 'Booking failed. Please try again.' })
  }
}

const getAppointments = async (req, res) => {
  try {
    const { phone } = req.params
    const appointments = await Appointment.find({ patientPhone: phone }).sort({ createdAt: -1 })
    res.json({ appointments, success: true })
  } catch (error) {
    res.status(500).json({ error: 'Server error' })
  }
}

module.exports = { getRecommendedDoctor, bookAppointment, getAppointments }