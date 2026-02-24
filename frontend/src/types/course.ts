export interface SyllabusItem {
  title: string;
  duration: string;
}

export interface Course {
  id: string;
  title: string;
  instructor: string;
  description: string;
  category: string;
  duration: string;
  lessons: number;
  enrolled: number;
  rating: number;
  progress?: number;
  image: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  syllabus: SyllabusItem[];
}
