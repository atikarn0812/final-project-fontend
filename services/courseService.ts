import { courses, categories } from "@/types/courses";

const API_URL = "https://courses-mock-api.onrender.com";

export const getCourses = async (): Promise<courses[]> => {
  const res = await fetch(`${API_URL}/courses`);
  if (!res.ok) {
    throw new Error("ดึงข้อมูลคอร์สไม่สำเร็จ");
  }

  return res.json();
};

export const getCategories = async (): Promise<categories> => {
  const res = await fetch(`${API_URL}/categories`, {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error("ดึงข้อมูลหมวดหมู่ไม่สำเร็จ");
  }

  return res.json();
};
