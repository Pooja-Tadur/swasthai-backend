const Appointment = require('../models/Appointment')

const getQueueStatus = async (req, res) => {
  try {
    const { doctorId, date } = req.params
    const appointments = await Appointment.find({ doctorId, date, status: { $in: ['booked', 'waiting', 'in-progress'] } }).sort({ tokenNumber: 1 })
    const currentToken = appointments.find(a => a.status === 'in-progress')?.tokenNumber || 0
    res.json({ appointments, currentToken, totalWaiting: appointments.length, success: true })
  } catch (error) {
    res.status(500).json({ error: 'Server error' })
  }
}

module.exports = { getQueueStatus }