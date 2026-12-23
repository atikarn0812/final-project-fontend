import { getCourses, getCategories } from "@/services/courseService";
import CoursesClient from "./CoursesClient";

async function Courses({ initialCategory }: { initialCategory?: string }) {
  const courses = await getCourses();
  const categories = await getCategories();
  return (
    <CoursesClient
      key={initialCategory}
      courses={courses}
      categories={categories}
      initialCategory={initialCategory}
    />
  );
}

export default Courses;
