import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Clear existing data (optional)
  await prisma.task.deleteMany();

  // Create sample tasks
  await prisma.task.createMany({
    data: [
      { userId: 1, title: 'Buy groceries', completed: false },
      { userId: 1, title: 'Finish NestJS project', completed: false },
      { userId: 2, title: 'Read a book', completed: true },
    ],
  });

  console.log('Seed data inserted!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
