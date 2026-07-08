const express = require('express')
const router = express.Router()
const { getWards, getWardById } = require('../controllers/wardController')
router.get('/', getWards)
router.get('/:id', getWardById)
module.exports = router