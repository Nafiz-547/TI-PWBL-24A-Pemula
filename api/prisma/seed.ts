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