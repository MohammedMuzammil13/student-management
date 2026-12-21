import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import StudentList from "./pages/StudentList";
import AddStudent from "./pages/AddStudent";
import EditStudent from "./pages/EditStudent";
import StudentDetails from "./pages/StudentDetails";
import Performance from "./pages/Performance";
import { seedStudents } from "./utils/helpers";

function App() {
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("students");
    return saved ? JSON.parse(saved) : seedStudents;
  });

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  function createStudentId() {
    const highest = students.reduce(
      (max, s) => Math.max(max, Number(s.studentId.slice(3))),
      0
    );
    return "STU" + String(highest + 1).padStart(3, "0");
  }

  function addStudent(data) {
    setStudents([...students, { ...data, studentId: createStudentId() }]);
  }

  function updateStudent(studentId, data) {
    setStudents(students.map((s) => (s.studentId === studentId ? { ...s, ...data } : s)));
  }

  function deleteStudent(studentId) {
    setStudents(students.filter((s) => s.studentId !== studentId));
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard students={students} />} />
        <Route
          path="/students"
          element={<StudentList students={students} deleteStudent={deleteStudent} />}
        />
        <Route
          path="/students/add"
          element={<AddStudent students={students} addStudent={addStudent} />}
        />
        <Route path="/students/:id" element={<StudentDetails students={students} />} />
        <Route
          path="/students/edit/:id"
          element={<EditStudent students={students} updateStudent={updateStudent} />}
        />
        <Route path="/performance" element={<Performance students={students} />} />
      </Routes>
    </Layout>
  );
}

export default App;