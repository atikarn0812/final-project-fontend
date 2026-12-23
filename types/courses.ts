export interface CourseDetail {
  id: number | string;
  title: string;
  duration: number | string;
}

export interface courses {
  id: number | string;
  name: string;
  description: string;
  category: string;
  image: string;
  coursesDtl: CourseDetail[];
}

export type categories = string[];
