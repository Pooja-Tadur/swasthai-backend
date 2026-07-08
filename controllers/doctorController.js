const doctors = [
  { id: 1, name: 'Dr. Anjali Sharma', specialization: 'Cardiologist', ward: 'Cardiology (Heart)', wardId: 2, floor: 'First Floor', wing: 'B', experience: '15 years', opdDays: 'Mon, Wed, Fri', opdTime: '9AM-1PM', available: true, rating: 4.9, languages: ['English', 'Hindi', 'Telugu'] },
  { id: 2, name: 'Dr. Rohan Reddy', specialization: 'Orthopedic Surgeon', ward: 'Orthopedics', wardId: 3, floor: 'First Floor', wing: 'A', experience: '12 years', opdDays: 'Tue, Thu, Sat', opdTime: '10AM-2PM', available: true, rating: 4.8, languages: ['English', 'Telugu'] },
  { id: 3, name: 'Dr. Priya Nair', specialization: 'Gynecologist', ward: 'Gynecology & Maternity', wardId: 5, floor: 'Second Floor', wing: 'D', experience: '10 years', opdDays: 'Mon-Sat', opdTime: '9AM-1PM', available: true, rating: 4.7, languages: ['English', 'Tamil', 'Telugu'] },
  { id: 4, name: 'Dr. Arun Kumar', specialization: 'Pediatrician', ward: 'Pediatrics (Children)', wardId: 4, floor: 'Second Floor', wing: 'C', experience: '8 years', opdDays: 'Mon-Sat', opdTime: '10AM-2PM', available: true, rating: 4.8, languages: ['English', 'Hindi', 'Telugu'] },
  { id: 5, name: 'Dr. Sita Devi', specialization: 'General Physician', ward: 'General Medicine', wardId: 6, floor: 'Ground Floor', wing: 'B', experience: '18 years', opdDays: 'Mon-Sat', opdTime: '8AM-3PM', available: true, rating: 4.9, languages: ['Telugu', 'Hindi', 'English'] },
  { id: 6, name: 'Dr. Vijay Rao', specialization: 'ENT Specialist', ward: 'ENT', wardId: 8, floor: 'First Floor', wing: 'C', experience: '9 years', opdDays: 'Mon, Wed, Fri', opdTime: '11AM-2PM', available: false, rating: 4.6, languages: ['Telugu', 'English'] },
  { id: 7, name: 'Dr. Meena Krishnan', specialization: 'Ophthalmologist', ward: 'Ophthalmology (Eyes)', wardId: 9, floor: 'First Floor', wing: 'D', experience: '11 years', opdDays: 'Tue, Thu, Sat', opdTime: '9AM-12PM', available: true, rating: 4.7, languages: ['Tamil', 'English'] },
  { id: 8, name: 'Dr. Suresh Babu', specialization: 'General Surgeon', ward: 'Surgery (OT)', wardId: 7, floor: 'Third Floor', wing: 'A', experience: '20 years', opdDays: 'Mon, Wed, Fri', opdTime: '8AM-11AM', available: true, rating: 4.9, languages: ['Telugu', 'English', 'Hindi'] },
]

const getDoctors = (req, res) => res.json({ doctors, success: true })
const getDoctorById = (req, res) => {
  const doctor = doctors.find(d => d.id === parseInt(req.params.id))
  if (!doctor) return res.status(404).json({ error: 'Doctor not found' })
  res.json({ doctor, success: true })
}

module.exports = { getDoctors, getDoctorById }