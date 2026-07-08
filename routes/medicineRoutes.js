const express = require('express')
const router = express.Router()
const { searchMedicine } = require('../controllers/medicineController')

router.post('/search', searchMedicine)

module.exports = router