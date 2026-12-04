export interface ProjectItem {
  slug: string
  id: string
  title: string
  shortTitle: string
  role: string
  platform: string
  year: string
  status: 'Completed' | 'In Development'
  liveUrl?: string
  summary: string
  knownFeatures: string[]
  technologies: {
    frontend: string[]
    backendAndData: string[]
    all: string[]
  }
  visualAccent: string
}

export const projectsData: ProjectItem[] = [
  {
    slug: 'smkn-01-pakuan-ratu',
    id: 'project-smkn-01',
    title: 'Website Rancang Bangun Sekolah SMKN 01 Pakuan Ratu',
    shortTitle: 'SMKN 01 Pakuan Ratu',
    role: 'Frontend Developer (Proyek Kelompok)',
    platform: 'Web Application',
    year: '2026',
    status: 'Completed',
    liveUrl: 'https://smkn1pakuanratu.web.id',
    summary:
      'Mengembangkan antarmuka website sekolah SMKN 01 Pakuan Ratu menggunakan React.js, TypeScript, dan Tailwind CSS serta mengintegrasikan tampilan dengan fitur login, dashboard, dan pengelolaan data menggunakan teknologi backend dan MySQL 8.',
    knownFeatures: [
      'Login',
      'CRUD data',
      'Dashboard',
      'Pengelolaan database',
    ],
    technologies: {
      frontend: [
        'React.js',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'CSS',
        'TanStack Query',
        'Zustand',
      ],
      backendAndData: [
        'Laravel',
        'Node.js',
        'Express.js',
        'Prisma ORM',
        'MySQL 8',
        'Sharp Engine',
        'Argon2id',
      ],
      all: [
        'Laravel',
        'CSS',
        'Node.js',
        'React.js',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'TanStack Query',
        'Zustand',
        'Express.js',
        'Prisma ORM',
        'MySQL 8',
        'Sharp Engine',
        'Argon2id',
      ],
    },
    visualAccent: 'from-[#318CE7] via-[#76BFFF] to-[#174A86]',
  },
  {
    slug: 'ai-education-app',
    id: 'project-ai-edu',
    title: 'Aplikasi Pendidikan Berbasis AI',
    shortTitle: 'AI Education App',
    role: 'Frontend Developer',
    platform: 'Android / Flutter',
    year: '2026',
    status: 'In Development',
    summary:
      'Terlibat dalam pengembangan aplikasi pendidikan berbasis AI menggunakan Flutter yang mengotomatisasi pembuatan soal kuis dan materi belajar adaptif berbasis AI dari satu prompt atau dokumen secara asinkron.',
    knownFeatures: [
      'Pengembangan antarmuka aplikasi Android menggunakan Flutter',
      'Pembuatan soal kuis otomatis berbasis AI',
      'Penyusunan materi belajar adaptif dari satu prompt atau dokumen secara asinkron',
    ],
    technologies: {
      frontend: ['Flutter'],
      backendAndData: [
        'Node.js',
        'TypeScript',
        'Express.js',
        'Prisma',
        'Python 3.12',
        'FastAPI',
        'PostgreSQL 16 + pgvector',
        'Redis + BullMQ',
        'S3-compatible private object storage',
      ],
      all: [
        'Flutter',
        'Node.js',
        'TypeScript',
        'Express.js',
        'Prisma',
        'Python 3.12',
        'FastAPI',
        'PostgreSQL 16 + pgvector',
        'Redis + BullMQ',
        'S3-compatible private object storage',
      ],
    },
    visualAccent: 'from-[#76BFFF] via-[#318CE7] to-[#12345A]',
  },
]
