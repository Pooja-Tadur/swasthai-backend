const getHospitals = async (req, res) => {
  try {
    const hospitals = [
      { id: 1, name: 'District General Hospital', distance: '2.3 km', beds: 12, phone: '108', type: 'Government', address: 'Main Road, District HQ', emergency: true },
      { id: 2, name: 'Primary Health Centre - Nandyal', distance: '0.8 km', beds: 4, phone: '104', type: 'PHC', address: 'Village Road', emergency: false },
      { id: 3, name: 'Community Health Centre', distance: '5.1 km', beds: 8, phone: '108', type: 'CHC', address: 'Block HQ', emergency: true },
      { id: 4, name: 'Sub-District Rural Hospital', distance: '6.7 km', beds: 6, phone: '108', type: 'Government', address: 'Sub-district HQ', emergency: true },
      { id: 5, name: 'Rural Maternity & Child Centre', distance: '3.4 km', beds: 5, phone: '104', type: 'PHC', address: 'Near Panchayat Office', emergency: false },
      { id: 6, name: 'Ayushman Arogya Hospital', distance: '8.2 km', beds: 20, phone: '108', type: 'Government', address: 'Town Centre', emergency: true },
    ]
    res.json({ hospitals, success: true })
  } catch (error) {
    res.status(500).json({ error: 'Server error' })
  }
}

module.exports = { getHospitals }