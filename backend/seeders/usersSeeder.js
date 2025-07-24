// seeder.js
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import User from '../models/User.js';
import bcrypt from 'bcrypt'

dotenv.config()

const seedUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)

    console.log('Database connected ✅')

    // Delete existing users
    await User.deleteMany()
    console.log('Old users deleted ❌')

    const hashedPassword = await bcrypt.hash('123456', 10)

    // Create sample users
    const users = [
      {
        name: 'Admin User',
        email: 'admin@example.com',
        password: hashedPassword,
        security_question: 'Your favorite color?',
        security_answer: 'Blue',
        contact_number: 3001234567,
        location: 'Lahore',
        user_name: 'admin123',
        birth_date: new Date('1990-01-01'),
        is_verified: true,
      },
      {
        name: 'Test User',
        email: 'test@example.com',
        password: hashedPassword,
        security_question: 'Your pet name?',
        security_answer: 'Tommy',
        contact_number: 3007654321,
        location: 'Karachi',
        user_name: 'testuser',
        birth_date: new Date('1995-06-15'),
      },
    ]

    await User.insertMany(users)
    console.log('Users Seeded 🚀')
    process.exit()
  } catch (error) {
    console.error('Seeding failed ❌', error)
    process.exit(1)
  }
}

seedUsers()