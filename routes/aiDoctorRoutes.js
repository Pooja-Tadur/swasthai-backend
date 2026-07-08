const express = require('express')
const router = express.Router()
const multer = require('multer')
const { aiDoctor } = require('../controllers/aiDoctorController')
const upload = multer({ storage: multer.memoryStorage() })
router.post('/', upload.single('image'), aiDoctor)
module.exports = router