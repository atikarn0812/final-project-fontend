// อ่าน/เขียน localStorage มี getProgress() และ saveCourseProgress()
const KEY = "course-progress";

export type ProgressMap = Record<string, string[]>;

export function getProgress(): ProgressMap {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveCourseProgress(courseId: string, completedIds: string[]) {
  const all = getProgress();
  all[courseId] = completedIds;
  localStorage.setItem(KEY, JSON.stringify(all));
}
