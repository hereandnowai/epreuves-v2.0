const prisma = require('../lib/prisma');
const bcrypt = require('bcryptjs');

async function main() {
  const hashedPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@hereandnow.co.in' },
    update: {},
    create: {
      email: 'admin@hereandnow.co.in',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });
  console.log({ admin });

  const studentPassword = await bcrypt.hash('student123', 10);
  const student = await prisma.user.upsert({
    where: { email: 'student@example.com' },
    update: {},
    create: {
      email: 'student@example.com',
      password: studentPassword,
      role: 'STUDENT',
    },
  });
  console.log({ student });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
