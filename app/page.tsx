import Courses from "@/components/courses/Courses";
import { Suspense } from "react";
import Herobar from "@/components/home/Herobar";
import GetToKnow from "@/components/home/GetToKnow";
import WhyChoose from "@/components/home/WhyChoose";

async function Home({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  return (
    <div>
      <header>
        <Herobar />
      </header>
      <main className="max-w-5xl mx-auto w-full px-6 py-5">
        <GetToKnow />
        <Suspense fallback={<div>กำลังโหลดคอร์ส...</div>}>
          <Courses initialCategory={category} />
        </Suspense>
        <WhyChoose />
      </main>
    </div>
  );
}

export default Home;
