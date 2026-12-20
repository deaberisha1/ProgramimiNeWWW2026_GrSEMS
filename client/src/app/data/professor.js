import data from "./professor.json" with { type: "json" };

export const PROFESSOR = { ...data.profile };
export const PROF_COURSES = [...data.courses];
export const STUDENTS_BY_COURSE = { ...data.studentsByCourse };
export const PROF_REQUESTS = [...data.requests];
export const PROF_SCHEDULE = [...data.schedule];

export async function loadProfessorData() {}

export function getTodayClasses() {
  const today = new Date().getDay();
  const mapped = today === 0 || today === 6 ? 0 : today - 1;
  return PROF_SCHEDULE.filter((c) => c.day === mapped).slice(0, 2);
}
