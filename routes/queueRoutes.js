const express = require('express')
const router = express.Router()
const { getQueueStatus } = require('../controllers/queueController')
router.get('/:doctorId/:date', getQueueStatus)
module.exports = router