const express = require('express')
const router = express.Router()
const { assessRisk } = require('../controllers/healthRiskController')
router.post('/', assessRisk)
module.exports = router