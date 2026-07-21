const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const dotenv = require('dotenv')

dotenv.config()

const app = express()
app.use(cors({
  origin: ['http://localhost:5173', 'https://swasthai.vercel.app', /\.vercel\.app$/],
  credentials: true
}))
app.use(express.json())

app.use('/api/symptoms', require('./routes/symptomRoutes'))
app.use('/api/medicines', require('./routes/medicineRoutes'))
app.use('/api/hospitals', require('./routes/hospitalRoutes'))
app.use('/api/auth', require('./routes/authRoutes'))
app.use('/api/appointments', require('./routes/appointmentRoutes'))
app.use('/api/wards', require('./routes/wardRoutes'))
app.use('/api/doctors', require('./routes/doctorRoutes'))
app.use('/api/queue', require('./routes/queueRoutes'))
app.use('/api/chat', require('./routes/chatRoutes'))
app.use('/api/health-risk', require('./routes/healthRiskRoutes'))
app.use('/api/prescription', require('./routes/prescriptionRoutes'))
app.use('/api/vitals', require('./routes/vitalsRoutes'))
app.use('/api/ai-doctor', require('./routes/aiDoctorRoutes'))
app.use('/api/outbreak', require('./routes/outbreakRoutes'))
app.use('/api/community-report', require('./routes/communityRoutes'))
app.get('/', (req, res) => res.json({ message: 'Swasth AI Backend Running ✅' }))

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected')
    app.listen(process.env.PORT || 5000, () => {
      console.log(`✅ Server running on port ${process.env.PORT || 5000}`)
    })
  })
  .catch(err => console.error('❌ MongoDB connection error:', err))