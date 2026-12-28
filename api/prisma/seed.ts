import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import * as bcrypt from 'bcrypt';
import { PrismaClient } from '../src/generated/prisma/client';
import { Role } from '../src/generated/prisma/enums';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL as string,
});
const prisma = new PrismaClient({ adapter });

async function main() {
  // 1. Seed Divisi
  const webDev = await prisma.division.upsert({
    where: { slug: 'web-development' },
    update: {},
    create: {
      name: 'Web Development',
      slug: 'web-development',
      description:
        'Belajar membangun aplikasi web modern dengan Next.js, NestJS, dan PostgreSQL.',
    },
  });

  const uiux = await prisma.division.upsert({
    where: { slug: 'ui-ux-design' },
    update: {},
    create: {
      name: 'UI/UX Design',
      slug: 'ui-ux-design',
      description:
        'Mempelajari riset pengguna, wireframe, design system, dan prototyping di Figma.',
    },
  });

  // 2. Seed Akun (Password dev: Password123!)
  const hashedPassword = await bcrypt.hash('Password123!', 10);

  await prisma.user.upsert({
    where: { email: 'admin@devcom.local' },
    update: {},
    create: {
      name: 'Admin DevCom',
      username: 'admin_devcom',
      email: 'admin@devcom.local',
      password: hashedPassword,
      role: Role.ADMIN,
    },
  });

  await prisma.user.upsert({
    where: { email: 'mentor.web@devcom.local' },
    update: { managedDivisionId: webDev.id },
    create: {
      name: 'Mentor Web Dev',
      username: 'mentor_web',
      email: 'mentor.web@devcom.local',
      password: hashedPassword,
      role: Role.MENTOR,
      managedDivisionId: webDev.id,
    },
  });

  await prisma.user.upsert({
    where: { email: 'mentor.uiux@devcom.local' },
    update: { managedDivisionId: uiux.id },
    create: {
      name: 'Mentor UI/UX',
      username: 'mentor_uiux',
      email: 'mentor.uiux@devcom.local',
      password: hashedPassword,
      role: Role.MENTOR,
      managedDivisionId: uiux.id,
    },
  });

  await prisma.user.upsert({
    where: { email: 'member@devcom.local' },
    update: {},
    create: {
      name: 'Member DevCom',
      username: 'member_devcom',
      email: 'member@devcom.local',
      password: hashedPassword,
      role: Role.MEMBER,
    },
  });

  // 3. Seed Materi Awal
  const webMaterial1 = await prisma.material.upsert({
    where: {
      divisionId_slug: {
        divisionId: webDev.id,
        slug: 'pengenalan-nestjs-rest-api',
      },
    },
    update: {},
    create: {
      divisionId: webDev.id,
      title: 'Pengenalan NestJS & REST API',
      slug: 'pengenalan-nestjs-rest-api',
      content:
        '## Pengenalan\nMembahas arsitektur Module, Controller, dan Service pada NestJS.\n\n## Global Prefix\nGunakan prefix /api agar endpoint konsisten.',
      tableOfContents: [
        { id: 'pengenalan', label: 'Pengenalan' },
        { id: 'global-prefix', label: 'Global Prefix' },
      ],
      videoUrl: 'https://www.youtube.com/watch?v=example-nestjs',
      slideUrl: 'https://docs.google.com/presentation/d/example-nestjs',
      order: 1,
    },
  });

  await prisma.material.upsert({
    where: {
      divisionId_slug: {
        divisionId: uiux.id,
        slug: 'dasar-auto-layout-figma',
      },
    },
    update: {},
    create: {
      divisionId: uiux.id,
      title: 'Dasar Auto Layout di Figma',
      slug: 'dasar-auto-layout-figma',
      content:
        '## Konsep Auto Layout\nMengatur jarak, padding, dan perilaku responsif komponen UI.',
      tableOfContents: [
        { id: 'konsep-auto-layout', label: 'Konsep Auto Layout' },
      ],
      slideUrl: 'https://www.figma.com/file/example-auto-layout',
      order: 1,
    },
  });

  // 4. Seed Tugas Awal (terhubung ke Materi 1 Web Dev)
  await prisma.assignment.upsert({
    where: { materialId: webMaterial1.id },
    update: {},
    create: {
      materialId: webMaterial1.id,
      title: 'Membuat Endpoint CRUD Users',
      instructions:
        'Buat modul Users di NestJS dengan endpoint POST, GET, PATCH, dan DELETE, lalu kumpulkan tautan repositori GitHub kamu.',
      dueDate: new Date('2027-01-15T16:59:59.000Z'),
    },
  });

  console.log('Seed data DevCom berhasil dijalankan.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });