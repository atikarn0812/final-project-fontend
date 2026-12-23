import { getCourses } from "@/services/courseService";
import LearnCourses from "@/components/LearnCourses";
import { Suspense } from "react";

interface PageProps {
  params: Promise<{ learn: string }>;
}
async function page({ params }: PageProps) {
  const { learn } = await params;
  const courses = await getCourses();
  const coursesFind = courses.find((item) => item.id === learn);
  if (!coursesFind) {
    return <div>ไม่พบคอร์สนี้</div>;
  }
  return (
    <Suspense>
      <LearnCourses coursesFind={coursesFind} />
    </Suspense>
  );
}

export default page;
