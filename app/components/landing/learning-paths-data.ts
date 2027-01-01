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
];
