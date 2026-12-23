import Courses from "@/components/courses/Courses";

async function page({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  return (
    <div className="max-w-5xl mx-auto px-6 pt-20 pb-10 w-full">
      <Courses initialCategory={category} />
    </div>
  );
}

export default page;
