const mongoose = require('mongoose')

const appointmentSchema = new mongoose.Schema({
  patientName: { type: String, required: true },
  patientPhone: { type: String, required: true },
  doctorId: { type: String, required: true },
  doctorName: { type: String, required: true },
  specialization: { type: String, required: true },
  ward: { type: String, required: true },
  floor: { type: String, required: true },
  date: { type: String, required: true },
  timeSlot: { type: String, required: true },
  tokenNumber: { type: Number },
  symptoms: { type: String },
  status: { type: String, enum: ['booked', 'waiting', 'in-progress', 'completed', 'cancelled'], default: 'booked' },
  createdAt: { type: Date, default: Date.now }
})

module.exports = mongoose.model('Appointment', appointmentSchema)