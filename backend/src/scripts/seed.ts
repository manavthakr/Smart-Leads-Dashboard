import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import User from '../models/User.model';
import Lead from '../models/Lead.model';
import connectDB from '../config/database';

const LEADS_DATA = [
  { name: 'Rahul Sharma', email: 'rahul.sharma@example.com', status: 'New', source: 'Instagram', notes: 'Interested in premium plan' },
  { name: 'Priya Patel', email: 'priya.patel@example.com', status: 'Contacted', source: 'Website', notes: 'Requested a demo' },
  { name: 'Amit Kumar', email: 'amit.kumar@example.com', status: 'Qualified', source: 'Referral', notes: 'Referred by Priya' },
  { name: 'Sneha Reddy', email: 'sneha.reddy@example.com', status: 'Lost', source: 'Website', notes: 'Went with competitor' },
  { name: 'Vikram Singh', email: 'vikram.singh@example.com', status: 'New', source: 'Instagram', notes: 'DM inquiry' },
  { name: 'Divya Nair', email: 'divya.nair@example.com', status: 'Contacted', source: 'Referral', notes: 'Follow-up scheduled' },
  { name: 'Arjun Mehta', email: 'arjun.mehta@example.com', status: 'Qualified', source: 'Website', notes: 'Budget confirmed' },
  { name: 'Kavya Iyer', email: 'kavya.iyer@example.com', status: 'New', source: 'Instagram', notes: 'Story interaction' },
  { name: 'Ravi Gupta', email: 'ravi.gupta@example.com', status: 'Contacted', source: 'Website', notes: 'Email sent' },
  { name: 'Meera Joshi', email: 'meera.joshi@example.com', status: 'Qualified', source: 'Referral', notes: 'High intent' },
  { name: 'Sanjay Tiwari', email: 'sanjay.tiwari@example.com', status: 'New', source: 'Website', notes: 'Contact form' },
  { name: 'Pooja Verma', email: 'pooja.verma@example.com', status: 'Lost', source: 'Instagram', notes: 'No response' },
  { name: 'Karan Malhotra', email: 'karan.malhotra@example.com', status: 'Contacted', source: 'Website', notes: 'Call scheduled' },
  { name: 'Ananya Das', email: 'ananya.das@example.com', status: 'Qualified', source: 'Referral', notes: 'Proposal sent' },
  { name: 'Rohit Kapoor', email: 'rohit.kapoor@example.com', status: 'New', source: 'Instagram', notes: 'Ad click' },
] as const;

const seed = async (): Promise<void> => {
  await connectDB();

  // Clear existing data
  await User.deleteMany({});
  await Lead.deleteMany({});
  console.log('🗑️  Cleared existing data');

  // Create demo users
  const adminUser = await User.create({
    name: 'Admin User',
    email: 'admin@smartleads.dev',
    password: 'Admin@123',
    role: 'admin',
  });

  const salesUser = await User.create({
    name: 'Sales User',
    email: 'sales@smartleads.dev',
    password: 'Sales@123',
    role: 'sales',
  });

  console.log('👤 Created demo users');

  // Create leads split between admin and sales
  const leadsToCreate = LEADS_DATA.map((lead, i) => ({
    ...lead,
    createdBy: i % 3 === 0 ? salesUser._id : adminUser._id,
  }));

  await Lead.insertMany(leadsToCreate);
  console.log(`📊 Created ${leadsToCreate.length} sample leads`);

  console.log('\n✅ Seed complete!');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('  Admin:  admin@smartleads.dev  /  Admin@123');
  console.log('  Sales:  sales@smartleads.dev  /  Sales@123');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  await mongoose.disconnect();
};

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
