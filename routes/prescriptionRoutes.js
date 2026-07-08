const express = require('express')
const router = express.Router()
const multer = require('multer')
const { scanPrescription } = require('../controllers/prescriptionController')
const upload = multer({ storage: multer.memoryStorage() })
router.post('/scan', upload.single('prescription'), scanPrescription)
module.exports = router