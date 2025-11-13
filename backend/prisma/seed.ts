import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@urhoboregistry.com' },
    update: {},
    create: {
      email: 'admin@urhoboregistry.com',
      password: adminPassword,
      role: 'SUPER_ADMIN',
      verificationStatus: 'VERIFIED',
      isEmailVerified: true,
    },
  });

  // Create test users
  const user1Password = await bcrypt.hash('password123', 10);
  const user1 = await prisma.user.create({
    data: {
      email: 'testuser1@example.com',
      password: user1Password,
      role: 'USER',
      country: 'Nigeria',
      state: 'Delta',
      city: 'Warri',
    },
  });

  const user2Password = await bcrypt.hash('password123', 10);
  const user2 = await prisma.user.create({
    data: {
      email: 'testuser2@example.com',
      password: user2Password,
      role: 'USER',
      country: 'Nigeria',
      state: 'Delta',
      city: 'Sapele',
    },
  });

  // Create sample profiles
  const profile1 = await prisma.personProfile.create({
    data: {
      uain: 'URH-OKP-2024-0001',
      userId: user1.id,
      fullName: 'Chief Ovie Okpe',
      clan: 'Okpe',
      village: 'Orerokpe',
      kingdom: 'Okpe Kingdom',
      fatherName: 'Elder John Okpe',
      grandfatherName: 'Pa Michael Okpe',
      dateOfBirth: new Date('1970-05-15'),
      placeOfBirth: 'Orerokpe',
      countryOfResidence: 'Nigeria',
      stateOfResidence: 'Delta',
      cityOfResidence: 'Warri',
      education: 'Bachelor\'s Degree in Business Administration',
      occupation: 'Community Leader',
      maritalStatus: 'Married',
      verificationStatus: 'VERIFIED',
    },
  });

  const profile2 = await prisma.personProfile.create({
    data: {
      uain: 'URH-AGB-2024-0002',
      userId: user2.id,
      fullName: 'Dr. Maria Agbon',
      clan: 'Agbon',
      village: 'Kokori',
      kingdom: 'Agbon Kingdom',
      fatherName: 'Chief Peter Agbon',
      grandfatherName: 'Pa James Agbon',
      dateOfBirth: new Date('1980-08-22'),
      placeOfBirth: 'Kokori',
      countryOfResidence: 'Nigeria',
      stateOfResidence: 'Delta',
      cityOfResidence: 'Sapele',
      education: 'PhD in Medicine',
      occupation: 'Medical Doctor',
      maritalStatus: 'Married',
      verificationStatus: 'PENDING',
    },
  });

  // Create cultural archive entries
  const archiveEntry1 = await prisma.culturalArchiveEntry.create({
    data: {
      title: 'Traditional Marriage Rites in Okpe Kingdom',
      category: 'MARRIAGE_RITES',
      kingdom: 'Okpe Kingdom',
      village: 'Orerokpe',
      language: 'en',
      body: 'The traditional marriage rites in Okpe Kingdom involve several steps including the introduction ceremony, bride price negotiation, and the traditional wedding ceremony. The process emphasizes family unity and community involvement.',
      createdByUserId: admin.id,
      isApproved: true,
      approvedByUserId: admin.id,
    },
  });

  const archiveEntry2 = await prisma.culturalArchiveEntry.create({
    data: {
      title: 'Kola Nut Ceremonies and Their Significance',
      category: 'KOLA_NUT_RITUALS',
      kingdom: 'Agbon Kingdom',
      language: 'en',
      body: 'The kola nut ceremony is a fundamental aspect of Urhobo culture, symbolizing hospitality, respect, and community bonding. The breaking of kola nut is accompanied by prayers and blessings.',
      createdByUserId: user1.id,
      isApproved: false,
    },
  });

  // Create Hall of Fame entries
  const hofEntry1 = await prisma.hallOfFameProfile.create({
    data: {
      fullName: 'Chief Mukoro Mowoe',
      shortBio: 'First President-General of the Urhobo Progress Union',
      category: 'GOVERNANCE',
      achievements: 'Chief Mukoro Mowoe was a prominent Urhobo leader who served as the first President-General of the Urhobo Progress Union. He was instrumental in uniting the Urhobo people and advocating for their rights.',
      era: '1900-1948',
      language: 'en',
      createdByUserId: admin.id,
      isApproved: true,
      approvedByUserId: admin.id,
    },
  });

  // Create geo units (kingdoms and villages)
  const okpeKingdom = await prisma.geoUnit.create({
    data: {
      type: 'KINGDOM',
      name: 'Okpe Kingdom',
      description: 'One of the major Urhobo kingdoms in Delta State',
      latitude: 5.5167,
      longitude: 5.7500,
    },
  });

  const orerokpeVillage = await prisma.geoUnit.create({
    data: {
      type: 'VILLAGE',
      name: 'Orerokpe',
      parentId: okpeKingdom.id,
      description: 'Traditional headquarters of Okpe Kingdom',
      latitude: 5.5167,
      longitude: 5.7500,
    },
  });

  console.log('Database seeded successfully!');
  console.log('Admin user: admin@urhoboregistry.com / admin123');
  console.log('Test user 1: testuser1@example.com / password123');
  console.log('Test user 2: testuser2@example.com / password123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });