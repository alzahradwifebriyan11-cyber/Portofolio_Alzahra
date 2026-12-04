export interface CertificateItem {
  id: string
  title: string
  issuer: string
  category: 'Dicoding' | 'IBM SkillsBuild'
  year: string
  focus: string
  description: string
  imagePath?: string
}

export const certificatesData: CertificateItem[] = [
  {
    id: 'cert-ibm-ai-agents',
    title: 'Unleashing the Power of AI Agents',
    issuer: 'IBM SkillsBuild',
    category: 'IBM SkillsBuild',
    year: '2026',
    focus: 'Artificial Intelligence',
    description:
      'Sertifikasi IBM SkillsBuild yang membahas konsep kerja AI Agents, pemanfaatan kecerdasan buatan untuk otomasi tugas, dan penerapannya dalam solusi digital modern.',
  },
  {
    id: 'cert-ibm-getting-started-data',
    title: 'Getting Started with Data (Earn a Credential!)',
    issuer: 'IBM SkillsBuild',
    category: 'IBM SkillsBuild',
    year: '2026',
    focus: 'Data & Analytics',
    description:
      'Kredensial IBM SkillsBuild mengenai dasar pengelolaan data, pemahaman struktur informasi, serta analisis data sebagai fondasi pengembangan aplikasi.',
  },
  {
    id: 'cert-dicoding-backend-js',
    title: 'Back End Pemula dengan JavaScript',
    issuer: 'Dicoding',
    category: 'Dicoding',
    year: '2025',
    focus: 'Backend & JavaScript',
    description:
      'Pelatihan Dicoding mengenai dasar pengembangan layanan back-end berbasis JavaScript dan Node.js, pengelolaan RESTful API, serta integrasi data sisi server.',
  },
  {
    id: 'cert-dicoding-dasar-js',
    title: 'Dasar Pemrograman JavaScript',
    issuer: 'Dicoding',
    category: 'Dicoding',
    year: '2025',
    focus: 'JavaScript Fundamentals',
    description:
      'Pelatihan Dicoding yang mencakup sintaks inti JavaScript, struktur data, pemrograman fungsional dan berorientasi objek, serta penanganan proses asinkron.',
  },
]
