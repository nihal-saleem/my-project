import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // 1. Clear existing products as requested
  await prisma.product.deleteMany({});
  console.log('Cleared all existing products.');

  // 2. Seed Admin User
  const adminEmail = 'admin@pro26.com';
  const hashedPassword = await bcrypt.hash('password', 10);
  
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      name: 'Admin Pro26',
      email: adminEmail,
      password: hashedPassword,
    },
  });

  console.log('Admin user seeded: admin@pro26.com / password');

  console.log('Seeding completed successfully! The database is now empty of products.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
