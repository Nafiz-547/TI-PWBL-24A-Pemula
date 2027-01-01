export interface LearningPath {
  code: string;
  title: string;
  description: string;
  tags: string[];
  pillColor: string;
  borderAccent: string;
  tilt: string;
}

export const learningPaths: LearningPath[] = [
  {
    code: "01",
    title: "Machine Learning",
    description:
      "Membangun dasar supervised dan unsupervised learning, lalu menerapkannya pada proyek dan studi kasus nyata.",
    tags: ["Google Colab", "Python", "Scikit-learn", "TensorFlow"],
    pillColor: "bg-rose-500 text-white",
    borderAccent: "border-b-rose-500/80 border-r-rose-500/80",
    tilt: "lg:-rotate-1 lg:hover:rotate-0",
  },
  {
    code: "02",
    title: "Android Development",
    description:
      "Mengembangkan aplikasi mobile menggunakan Flutter, menghubungkannya dengan backend, hingga siap dirilis.",
    tags: ["Flutter", "Firebase", "Dart"],
    pillColor: "bg-primary text-primary-foreground",
    borderAccent: "border-b-primary/80 border-r-primary/80",
    tilt: "lg:rotate-0",
  },
  {
    code: "03",
    title: "Web Development",
    description:
      "Mempelajari pengembangan frontend dan backend modern untuk membangun aplikasi web kolaboratif dari nol.",
    tags: ["React / Next.js", "NestJS", "TypeScript"],
    pillColor: "bg-sky-500 text-white",
    borderAccent: "border-b-sky-500/80 border-r-sky-500/80",
    tilt: "lg:rotate-1 lg:hover:rotate-0",
  },
  {
    code: "04",
    title: "UI/UX Design",
    description:
      "Menerapkan design thinking, riset pengguna, pembuatan wireframe, dan prototipe antarmuka produk digital.",
    tags: ["Figma", "User research", "Prototyping"],
    pillColor: "bg-amber-400 text-zinc-950",
    borderAccent: "border-b-amber-400/80 border-r-amber-400/80",
    tilt: "lg:rotate-1 lg:hover:rotate-0",
  },
  {
    code: "05",
    title: "Product Management",
    description:
      "Memahami siklus hidup produk, analisis pasar, penyusunan roadmap, serta kolaborasi tim dengan metode Agile.",
    tags: ["Agile", "Roadmapping", "Market analysis"],
    pillColor: "bg-sky-500 text-white",
    borderAccent: "border-b-sky-500/80 border-r-sky-500/80",
    tilt: "lg:rotate-0",
  },
  {
    code: "06",
    title: "Cyber Security",
    description:
      "Berlatih teknik Red Team dan Blue Team mulai dari simulasi serangan, pemantauan keamanan, hingga respons insiden.",
    tags: ["Red Team", "Blue Team", "CTFs"],
    pillColor: "bg-rose-500 text-white",
    borderAccent: "border-b-rose-500/80 border-r-rose-500/80",
    tilt: "lg:-rotate-1 lg:hover:rotate-0",
  },
];
