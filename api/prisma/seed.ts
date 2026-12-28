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