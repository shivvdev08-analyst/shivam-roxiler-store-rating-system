const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // Clean existing data
  await prisma.rating.deleteMany();
  await prisma.store.deleteMany();
  await prisma.user.deleteMany();

  const hashedAdminPassword = await bcrypt.hash('Admin@1234', 10);
  const hashedUser1Password = await bcrypt.hash('User@1234', 10);
  const hashedUser2Password = await bcrypt.hash('User2@1234', 10);
  const hashedOwner1Password = await bcrypt.hash('Owner@1234', 10);
  const hashedOwner2Password = await bcrypt.hash('Owner2@1234', 10);

  // 1. Create Admin
  const admin = await prisma.user.create({
    data: {
      name: 'System Administrator User Roxiler', // 33 chars
      email: 'admin@roxiler.com',
      password: hashedAdminPassword,
      address: '100 Admin Corporate Plaza, Suite 500, Tech City',
      role: 'ADMIN'
    }
  });

  // 2. Create Normal Users
  const user1 = await prisma.user.create({
    data: {
      name: 'Normal Demo User One Roxiler', // 28 chars
      email: 'user1@roxiler.com',
      password: hashedUser1Password,
      address: '200 Resident Street, Sector 4, Silicon Valley',
      role: 'USER'
    }
  });

  const user2 = await prisma.user.create({
    data: {
      name: 'Normal Demo User Two Roxiler', // 28 chars
      email: 'user2@roxiler.com',
      password: hashedUser2Password,
      address: '300 Green Avenue, Sector 9, Silicon Valley',
      role: 'USER'
    }
  });

  // 3. Create Store Owners
  const owner1 = await prisma.user.create({
    data: {
      name: 'Store Owner Demo User Roxiler', // 29 chars
      email: 'owner@roxiler.com',
      password: hashedOwner1Password,
      address: '400 Commerce Boulevard, Commercial Hub, Metropolis',
      role: 'STORE_OWNER'
    }
  });

  const owner2 = await prisma.user.create({
    data: {
      name: 'Store Owner Two Demo Roxiler', // 28 chars
      email: 'owner2@roxiler.com',
      password: hashedOwner2Password,
      address: '500 Merchant Way, Business District, Metro City',
      role: 'STORE_OWNER'
    }
  });

  // 4. Create Stores
  const store1 = await prisma.store.create({
    data: {
      name: 'Tech Superstore Central Hub',
      email: 'techstore@roxiler.com',
      address: '123 Tech Park Road, Sector 5, Tech City',
      ownerId: owner1.id
    }
  });

  const store2 = await prisma.store.create({
    data: {
      name: 'Gourmet Coffee Roasters Cafe',
      email: 'coffeecafe@roxiler.com',
      address: '456 Central Avenue, Downtown Plaza, Metropolis',
      ownerId: owner2.id
    }
  });

  // 5. Create Seed Ratings
  await prisma.rating.createMany({
    data: [
      {
        rating: 5,
        userId: user1.id,
        storeId: store1.id
      },
      {
        rating: 4,
        userId: user2.id,
        storeId: store1.id
      },
      {
        rating: 5,
        userId: user1.id,
        storeId: store2.id
      },
      {
        rating: 3,
        userId: user2.id,
        storeId: store2.id
      }
    ]
  });

  console.log('✅ Database seeded successfully with demo users, stores, and ratings!');
  console.log('--------------------------------------------------');
  console.log('Demo Accounts Created:');
  console.log('1. Admin:       admin@roxiler.com / Admin@1234');
  console.log('2. Normal User: user1@roxiler.com / User@1234');
  console.log('3. Normal User: user2@roxiler.com / User2@1234');
  console.log('4. Store Owner: owner@roxiler.com / Owner@1234');
  console.log('5. Store Owner: owner2@roxiler.com / Owner2@1234');
  console.log('--------------------------------------------------');
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
