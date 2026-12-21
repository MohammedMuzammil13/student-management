import { useNavigate } from "react-router-dom";
import StudentForm from "../components/StudentForm";

function AddStudent({ students, addStudent }) {
  const navigate = useNavigate();

  function handleAdd(data) {
    addStudent(data);
    navigate("/students");
  }

  return (
    <div>
      <h2 className="font-bold text-xl mb-4">Add Student</h2>
      <StudentForm students={students} onSubmit={handleAdd} buttonLabel="Register" />
    </div>
  );
}

export default AddStudent;