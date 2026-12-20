import data from "./student.json" with { type: "json" };
import consultationsData from "./consultations.json" with { type: "json" };

export const profile = { ...data.profile };
export const upcomingExams = [...data.upcomingExams];
export const recentGrades = [...data.recentGrades];
export const notifications = [...data.notifications];
export const transcript = [...data.transcript];
export const schedule = [...data.schedule];
export const paymentHistory = [...data.paymentHistory];
export const courses = [...data.courses];
export const examCourses = [...data.examCourses];
export const consultationProfessors = [...data.consultationProfessors];
export const bookedSlots = { ...data.bookedSlots };
export const attendanceSemesters = [...data.attendanceSemesters];
export const attendanceCourses = [...data.attendanceCourses];
export const attendanceSummary = [...data.attendanceSummary];
export const attendanceLogs = { ...data.attendanceLogs };
export const consultations = [...consultationsData];

export async function loadStudentData() {}
