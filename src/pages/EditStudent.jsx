import { useParams, useNavigate, Link } from "react-router-dom";
import StudentForm from "../components/StudentForm";

function EditStudent({ students, updateStudent }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const student = students.find((s) => s.studentId === id);

  if (!student) {
    return (
      <div>
        <p className="mb-2">Student not found.</p>
        <Link to="/students" className="text-[#104e64] underline">
          Back to students
        </Link>
      </div>
    );
  }

  function handleUpdate(data) {
    updateStudent(student.studentId, data);
    navigate("/students");
  }

  return (
    <div>
      <h2 className="font-bold text-xl mb-4">Edit Student</h2>
      <StudentForm
        key={student.studentId}
        students={students}
        initialData={student}
        onSubmit={handleUpdate}
        buttonLabel="Update"
      />
    </div>
  );
}

export default EditStudent;