const wards = [
  { id: 1, name: 'Emergency & Casualty', floor: 'Ground Floor', wing: 'A', color: '#DC2626', icon: '🚨', description: 'For life-threatening emergencies, accidents, trauma', phone: '108', open24x7: true, beds: { total: 20, available: 5 } },
  { id: 2, name: 'Cardiology (Heart)', floor: 'First Floor', wing: 'B', color: '#E8849F', icon: '❤️', description: 'Heart disease, ECG, angioplasty, cardiac care', phone: '104', open24x7: false, opdTime: '9AM-1PM', beds: { total: 30, available: 8 } },
  { id: 3, name: 'Orthopedics', floor: 'First Floor', wing: 'A', color: '#D4AF87', icon: '🦴', description: 'Bone fractures, joint pain, spine issues, surgery', phone: '105', open24x7: false, opdTime: '10AM-2PM', beds: { total: 25, available: 12 } },
  { id: 4, name: 'Pediatrics (Children)', floor: 'Second Floor', wing: 'C', color: '#10b981', icon: '👶', description: 'Children health, vaccinations, newborn care', phone: '106', open24x7: true, beds: { total: 20, available: 6 } },
  { id: 5, name: 'Gynecology & Maternity', floor: 'Second Floor', wing: 'D', color: '#8b5cf6', icon: '🤱', description: 'Pregnancy, delivery, women health, gynec surgery', phone: '107', open24x7: true, beds: { total: 35, available: 10 } },
  { id: 6, name: 'General Medicine', floor: 'Ground Floor', wing: 'B', color: '#3B6E91', icon: '💊', description: 'Fever, infections, diabetes, BP, general illness', phone: '109', open24x7: false, opdTime: '8AM-3PM', beds: { total: 40, available: 15 } },
  { id: 7, name: 'Surgery (OT)', floor: 'Third Floor', wing: 'A', color: '#0F9D6B', icon: '🔬', description: 'All surgical procedures, operation theatre', phone: '110', open24x7: true, beds: { total: 15, available: 3 } },
  { id: 8, name: 'ENT (Ear/Nose/Throat)', floor: 'First Floor', wing: 'C', color: '#f59e0b', icon: '👂', description: 'Ear pain, hearing loss, throat infection, sinus', phone: '111', open24x7: false, opdTime: '11AM-2PM', beds: { total: 10, available: 4 } },
  { id: 9, name: 'Ophthalmology (Eyes)', floor: 'First Floor', wing: 'D', color: '#6366f1', icon: '👁️', description: 'Eye problems, cataract surgery, vision testing', phone: '112', open24x7: false, opdTime: '9AM-12PM', beds: { total: 10, available: 2 } },
  { id: 10, name: 'Physiotherapy', floor: 'Ground Floor', wing: 'C', color: '#14b8a6', icon: '🏃', description: 'Rehab, mobility therapy, pain management', phone: '113', open24x7: false, opdTime: '8AM-5PM', beds: { total: 8, available: 3 } },
  { id: 11, name: 'ICU (Critical Care)', floor: 'Third Floor', wing: 'B', color: '#DC2626', icon: '🏥', description: 'Intensive care for critically ill patients', phone: '114', open24x7: true, beds: { total: 10, available: 1 } },
  { id: 12, name: 'Radiology / X-Ray', floor: 'Ground Floor', wing: 'D', color: '#64748b', icon: '🔭', description: 'X-Ray, MRI, CT scan, ultrasound', phone: '115', open24x7: false, opdTime: '8AM-6PM', beds: { total: 0, available: 0 } },
  { id: 13, name: 'Laboratory / Pathology', floor: 'Ground Floor', wing: 'D', color: '#7c3aed', icon: '🧪', description: 'Blood tests, urine tests, biopsy, reports', phone: '116', open24x7: false, opdTime: '7AM-8PM', beds: { total: 0, available: 0 } },
  { id: 14, name: 'Pharmacy', floor: 'Ground Floor', wing: 'A', color: '#059669', icon: '💉', description: 'Medicines, prescriptions, Jan Aushadhi', phone: '117', open24x7: true, beds: { total: 0, available: 0 } },
  { id: 15, name: 'Reception & Registration', floor: 'Ground Floor', wing: 'A', color: '#C2447A', icon: '📋', description: 'Patient registration, OPD cards, information', phone: '100', open24x7: false, opdTime: '7AM-8PM', beds: { total: 0, available: 0 } },
]

const getWards = (req, res) => res.json({ wards, success: true })
const getWardById = (req, res) => {
  const ward = wards.find(w => w.id === parseInt(req.params.id))
  if (!ward) return res.status(404).json({ error: 'Ward not found' })
  res.json({ ward, success: true })
}

module.exports = { getWards, getWardById }