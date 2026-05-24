const mongoose = require('mongoose');
const User = require('../models/User');
const dotenv = require('dotenv');

dotenv.config();

/** Seeded admin login (password matches User model rules: upper, lower, digit, @$!%*?&) */
const ADMIN_EMAIL = 'admin@maxpower.com';
const ADMIN_PASSWORD = 'MaxPower@Adm1n!';

const seedAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        let admin = await User.findOne({ email: ADMIN_EMAIL }).select('+password');

        if (admin) {
            admin.name = 'Admin User';
            admin.password = ADMIN_PASSWORD;
            admin.role = 'admin';
            admin.phoneNumber = '+962791234567';
            admin.address = 'Admin Address, Amman, Jordan';
            await admin.save();
            console.log('Admin user updated (password reset).');
        } else {
            admin = await User.create({
                name: 'Admin User',
                email: ADMIN_EMAIL,
                password: ADMIN_PASSWORD,
                phoneNumber: '+962791234567',
                address: 'Admin Address, Amman, Jordan',
                image: 'default-admin.jpg',
                role: 'admin',
            });
            console.log('Admin user created.');
        }

        console.log('\n--- Admin login ---');
        console.log('Email:   ', ADMIN_EMAIL);
        console.log('Password:', ADMIN_PASSWORD);
        console.log('-------------------\n');

        process.exit(0);
    } catch (error) {
        console.error('Error seeding admin:', error);
        process.exit(1);
    }
};

seedAdmin();
