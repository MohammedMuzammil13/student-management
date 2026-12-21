export const subjects = ["Maths", "Physics", "Chemistry", "English", "Programming"];

export const departments = [
  "Computer Science",
  "Information Technology",
  "Electronics",
  "Mechanical",
  "Civil",
];

export const years = ["1st Year", "2nd Year", "3rd Year", "4th Year"];

export function getTotal(student) {
  return student.marks.reduce((sum, mark) => sum + Number(mark), 0);
}

export function getAverage(student) {
  return getTotal(student) / student.marks.length;
}

export function getPercentage(student) {
  return (getTotal(student) / (student.marks.length * 100)) * 100;
}

export function getStatus(percentage) {
  if (percentage >= 75) return "Excellent";
  if (percentage >= 60) return "Good";
  if (percentage >= 40) return "Average";
  return "Needs Improvement";
}

export const seedStudents = [
  {
    studentId: "STU001",
    name: "Arun Kumar",
    rollNumber: "101",
    email: "arun@gmail.com",
    phone: "9876543210",
    department: "Computer Science",
    year: "2nd Year",
    gender: "Male",
    admissionDate: "2026-08-12",
    status: "Active",
    marks: [90, 85, 92, 88, 95],
  },
  {
    studentId: "STU002",
    name: "Priya Sharma",
    rollNumber: "102",
    email: "priya@gmail.com",
    phone: "9876501234",
    department: "Information Technology",
    year: "3rd Year",
    gender: "Female",
    admissionDate: "2026-08-14",
    status: "Active",
    marks: [78, 82, 74, 80, 85],
  },
  {
    studentId: "STU003",
    name: "Rahul Singh",
    rollNumber: "103",
    email: "rahul@gmail.com",
    phone: "9812345670",
    department: "Mechanical",
    year: "1st Year",
    gender: "Male",
    admissionDate: "2026-08-20",
    status: "Inactive",
    marks: [55, 48, 60, 52, 45],
  },
  {
    studentId: "STU004",
    name: "Divya Nair",
    rollNumber: "104",
    email: "divya@gmail.com",
    phone: "9845012345",
    department: "Electronics",
    year: "4th Year",
    gender: "Female",
    admissionDate: "2026-09-02",
    status: "Active",
    marks: [65, 70, 68, 72, 60],
  },
  {
    studentId: "STU005",
    name: "Karthik Raja",
    rollNumber: "105",
    email: "karthik@gmail.com",
    phone: "9790012345",
    department: "Civil",
    year: "2nd Year",
    gender: "Male",
    admissionDate: "2026-09-10",
    status: "Active",
    marks: [35, 42, 38, 30, 40],
  },
  {
    studentId: "STU006",
    name: "Meena Devi",
    rollNumber: "106",
    email: "meena@gmail.com",
    phone: "9751234567",
    department: "Computer Science",
    year: "3rd Year",
    gender: "Female",
    admissionDate: "2026-09-15",
    status: "Active",
    marks: [88, 91, 84, 79, 93],
  },
];