const express = require('express')
const router = express.Router()
const { analyzeVitals } = require('../controllers/vitalsController')
router.post('/', analyzeVitals)
module.exports = router