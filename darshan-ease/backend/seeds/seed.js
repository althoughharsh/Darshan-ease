const path = require('path');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const connectDB = require('../config/db');
const User = require('../models/User');
const Temple = require('../models/Temple');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const seedData = async () => {
  try {
    await connectDB();

    let adminUser = await User.findOne({ email: 'admin@darshanease.com' });

    if (!adminUser) {
      const hashedPassword = await bcrypt.hash('Admin@123', 10);
      adminUser = await User.create({
        name: 'DarshanEase Admin',
        email: 'admin@darshanease.com',
        password: hashedPassword,
        role: 'ADMIN',
      });
    }

    await Temple.deleteMany({});

    const temples = [
      {
        name: 'Shree Siddhivinayak Temple',
        location: 'Mumbai, Maharashtra',
        description:
          'A revered Hindu temple dedicated to Lord Ganesha, known for its spiritual significance and daily darshan.',
        imageUrl:
          'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80',
        createdBy: adminUser._id,
      },
      {
        name: 'Kashi Vishwanath Temple',
        location: 'Varanasi, Uttar Pradesh',
        description:
          'One of the most famous temples dedicated to Lord Shiva, located on the banks of the sacred Ganga river.',
        imageUrl:
          'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80',
        createdBy: adminUser._id,
      },
      {
        name: 'Tirumala Venkateswara Temple',
        location: 'Tirupati, Andhra Pradesh',
        description:
          'A major pilgrimage temple dedicated to Lord Venkateswara, visited by millions of devotees every year.',
        imageUrl:
          'https://images.unsplash.com/photo-1627894483210-5f9f2d7adf96?auto=format&fit=crop&w=1200&q=80',
        createdBy: adminUser._id,
      },
    ];

    await Temple.insertMany(temples);

    console.log('Seed data inserted successfully');
    process.exit(0);
  } catch (error) {
    console.error(`Seeding failed: ${error.message}`);
    process.exit(1);
  }
};

seedData();
