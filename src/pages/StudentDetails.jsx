import { useParams, Link } from "react-router-dom";
import { subjects, getTotal, getAverage, getPercentage, getStatus } from "../utils/helpers";

function StudentDetails({ students }) {
  const { id } = useParams();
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

  const percentage = getPercentage(student);

  const details = [
    ["Student ID", student.studentId],
    ["Name", student.name],
    ["Roll Number", student.rollNumber],
    ["Email", student.email],
    ["Phone", student.phone],
    ["Department", student.department],
    ["Year", student.year],
    ["Gender", student.gender],
    ["Admission Date", student.admissionDate],
    ["Status", student.status],
  ];

  return (
    <div>
      <h2 className="font-bold text-xl mb-4">Student Details</h2>

      <div className="bg-white border border-gray-300 p-5 max-w-3xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {details.map(([label, value]) => (
            <div key={label}>
              <span className="font-bold">{label}: </span>
              {value}
            </div>
          ))}
        </div>

        <h3 className="font-bold mt-5 mb-2">Marks</h3>
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300 text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="border border-gray-300 p-2">Subject</th>
                <th className="border border-gray-300 p-2">Marks</th>
              </tr>
            </thead>
            <tbody>
              {subjects.map((subject, index) => (
                <tr key={subject}>
                  <td className="border border-gray-300 p-2">{subject}</td>
                  <td className="border border-gray-300 p-2">{student.marks[index]} / 100</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-2">
          <div>
            <span className="font-bold">Total: </span>
            {getTotal(student)} / {student.marks.length * 100}
          </div>
          <div>
            <span className="font-bold">Average: </span>
            {getAverage(student).toFixed(2)}
          </div>
          <div>
            <span className="font-bold">Percentage: </span>
            {percentage.toFixed(2)}%
          </div>
          <div>
            <span className="font-bold">Performance: </span>
            {getStatus(percentage)}
          </div>
        </div>

        <div className="mt-5">
          <Link
            to={"/students/edit/" + student.studentId}
            className="bg-[#104e64] text-white px-4 py-2 rounded mr-3"
          >
            Edit
          </Link>
          <Link to="/students" className="text-[#104e64] underline">
            Back to students
          </Link>
        </div>
      </div>
    </div>
  );
}

export default StudentDetails;