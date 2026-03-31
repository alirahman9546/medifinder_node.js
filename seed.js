const mongoose = require('mongoose');
const Medicine = require('./models/Medicine');
const MedicalStore = require('./models/MedicalStore');
require('dotenv').config();

const medicines = [
  { name: 'Paracetamol', category: 'Pain Relief', description: 'Fever and pain relief', price: 25, manufacturer: 'GSK', requiresPrescription: false, image: '💊' },
  { name: 'Amoxicillin', category: 'Antibiotics', description: 'Antibiotic for infections', price: 120, manufacturer: 'Cipla', requiresPrescription: true, image: '💊' },
  { name: 'Cetirizine', category: 'Allergy', description: 'Antihistamine for allergies', price: 45, manufacturer: 'Sun Pharma', requiresPrescription: false, image: '💊' },
  { name: 'Metformin', category: 'Diabetes', description: 'Blood sugar control', price: 85, manufacturer: 'Lupin', requiresPrescription: true, image: '💊' },
  { name: 'Omeprazole', category: 'Gastro', description: 'Acid reflux treatment', price: 60, manufacturer: 'Dr. Reddy', requiresPrescription: false, image: '💊' },
  { name: 'Azithromycin', category: 'Antibiotics', description: 'Broad spectrum antibiotic', price: 150, manufacturer: 'Cipla', requiresPrescription: true, image: '💊' },
  { name: 'Vitamin D3', category: 'Vitamins', description: 'Vitamin D supplement', price: 200, manufacturer: 'HealthVit', requiresPrescription: false, image: '💊' },
  { name: 'Ibuprofen', category: 'Pain Relief', description: 'Anti-inflammatory pain relief', price: 35, manufacturer: 'Abbott', requiresPrescription: false, image: '💊' },
  { name: 'Atorvastatin', category: 'Cardiac', description: 'Cholesterol control', price: 95, manufacturer: 'Pfizer', requiresPrescription: true, image: '💊' },
  { name: 'Montelukast', category: 'Allergy', description: 'Asthma and allergy control', price: 110, manufacturer: 'MSD', requiresPrescription: true, image: '💊' },
  { name: 'Pantoprazole', category: 'Gastro', description: 'Stomach acid reducer', price: 70, manufacturer: 'Sun Pharma', requiresPrescription: false, image: '💊' },
  { name: 'Multivitamin', category: 'Vitamins', description: 'Daily vitamin supplement', price: 180, manufacturer: 'Revital', requiresPrescription: false, image: '💊' },
];

const stores = [
  { name: 'MedPlus Pharmacy', address: '12 Main Street, Sector 17', city: 'Chandigarh', phone: '0172-4561234', openTime: '8:00 AM', closeTime: '10:00 PM', rating: 4.5, distance: '0.5 km' },
  { name: 'Apollo Pharmacy', address: '45 Model Town', city: 'Ludhiana', phone: '0161-2345678', openTime: '9:00 AM', closeTime: '9:00 PM', rating: 4.3, distance: '1.2 km' },
  { name: 'Wellness Forever', address: '78 GT Road', city: 'Ludhiana', phone: '0161-3456789', isOpen24Hours: true, rating: 4.7, distance: '2.1 km' },
  { name: 'Jan Aushadhi Store', address: '22 Civil Lines', city: 'Amritsar', phone: '0183-4567890', openTime: '8:00 AM', closeTime: '8:00 PM', rating: 4.0, distance: '0.8 km' },
  { name: 'HealthKart Store', address: '5 Sarabha Nagar', city: 'Ludhiana', phone: '0161-5678901', openTime: '10:00 AM', closeTime: '8:00 PM', rating: 4.2, distance: '3.0 km' },
  { name: 'Lifeline Pharmacy', address: '99 Lawrence Road', city: 'Amritsar', phone: '0183-6789012', isOpen24Hours: true, rating: 4.6, distance: '1.5 km' },
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  await Medicine.deleteMany({});
  await MedicalStore.deleteMany({});

  const savedMeds = await Medicine.insertMany(medicines);
  console.log('✅ Medicines seeded');

  // Assign some medicines to each store
  const storesWithMeds = stores.map((store, i) => ({
    ...store,
    medicines: savedMeds.slice(i % 4, (i % 4) + 6).map(m => m._id)
  }));

  await MedicalStore.insertMany(storesWithMeds);
  console.log('✅ Stores seeded');

  mongoose.disconnect();
  console.log('🎉 Seeding complete!');
}

seed().catch(console.error);