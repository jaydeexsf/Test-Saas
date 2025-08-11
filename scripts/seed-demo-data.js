import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import Org from '../backend/src/models/Org.js'
import User from '../backend/src/models/User.js'
import Person from '../backend/src/models/Person.js'

const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/credentialguard'

async function seedDemoData() {
  try {
    await mongoose.connect(mongoUri)
    console.log('Connected to MongoDB')

    // Create demo organization
    const org = await Org.create({
      name: 'Demo Organization',
      settings: { demo: true }
    })

    // Create demo admin user
    const passwordHash = await bcrypt.hash('demo123', 10)
    const admin = await User.create({
      orgId: org._id,
      email: 'admin@demo.credentialguard.com',
      passwordHash,
      role: 'admin',
      name: 'Demo Admin'
    })

    // Create demo people
    const people = await Person.create([
      {
        orgId: org._id,
        name: 'John Smith',
        employeeId: 'EMP001',
        meta: { department: 'Engineering', title: 'Senior Developer' }
      },
      {
        orgId: org._id,
        name: 'Sarah Johnson',
        employeeId: 'EMP002',
        meta: { department: 'Marketing', title: 'Marketing Manager' }
      },
      {
        orgId: org._id,
        name: 'Mike Wilson',
        employeeId: 'EMP003',
        meta: { department: 'Sales', title: 'Sales Director' }
      }
    ])

    console.log('Demo data seeded successfully!')
    console.log(`Organization: ${org.name}`)
    console.log(`Admin: ${admin.email} (password: demo123)`)
    console.log(`People: ${people.length} created`)

    await mongoose.disconnect()
  } catch (error) {
    console.error('Error seeding demo data:', error)
    process.exit(1)
  }
}

seedDemoData()
