const express = require('express')
const router = express.Router()
const { getRecommendedDoctor, bookAppointment, getAppointments } = require('../controllers/appointmentController')
router.post('/recommend', getRecommendedDoctor)
router.post('/book', bookAppointment)
router.get('/patient/:phone', getAppointments)
module.exports = router