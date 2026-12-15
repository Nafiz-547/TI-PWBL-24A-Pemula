export type UserRole = 'MEMBER' | 'MENTOR' | 'ADMIN';

export interface CrmUser {
  id: string;
  name: string;
  username: string;
  email: string;
  role: UserRole;
  division: string;
}

export interface CrmDivision {
  id: string;
  name: string;
  description: string;
  mentorName: string;
  memberCount: number;
}

export interface CrmSubmission {
  id: string;
  studentName: string;
  division: string;
  materialTitle: string;
  repoUrl: string;
  status: 'PENDING' | 'VALID' | 'REVISION';
  submittedAt: string;
}

export const MOCK_USERS: CrmUser[] = [
  { id: '1', name: 'Budi Santoso', username: 'budisantoso', email: 'budi@gmail.com', role: 'MEMBER', division: 'Web Development' },
  { id: '2', name: 'Siti Aminah', username: 'sitiaminah', email: 'siti@gmail.com', role: 'MENTOR', division: 'Web Development' },
  { id: '3', name: 'Andi Wijaya', username: 'andiwijaya', email: 'andi@gmail.com', role: 'MEMBER', division: 'UI/UX Design' },
  { id: '4', name: 'Rizky Pratama', username: 'rizkyadmin', email: 'rizky@gmail.com', role: 'ADMIN', division: 'Semua Divisi' },
];

export const MOCK_DIVISIONS: CrmDivision[] = [
  { id: 'd1', name: 'Web Development', description: 'Belajar Next.js, NestJS, dan REST API', mentorName: 'Siti Aminah', memberCount: 24 },
  { id: 'd2', name: 'UI/UX Design', description: 'Riset pengguna, Wireframing, dan Prototyping Figma', mentorName: 'Dimas Arya', memberCount: 18 },
  { id: 'd3', name: 'Cloud & DevOps', description: 'Deployment server, Docker, dan CI/CD', mentorName: 'Belum Ditentukan', memberCount: 12 },
];

export const MOCK_SUBMISSIONS: CrmSubmission[] = [
  {
    id: 's1',
    studentName: 'Budi Santoso',
    division: 'Web Development',
    materialTitle: 'Setup REST API dengan NestJS',
    repoUrl: 'https://github.com/budisantoso/tugas-nestjs',
    status: 'PENDING',
    submittedAt: '15 Des 2026, 14:20',
  },
  {
    id: 's2',
    studentName: 'Andi Wijaya',
    division: 'UI/UX Design',
    materialTitle: 'Design System Mobile App',
    repoUrl: 'https://figma.com/file/contoh-uiux',
    status: 'VALID',
    submittedAt: '14 Des 2026, 19:05',
  },
];