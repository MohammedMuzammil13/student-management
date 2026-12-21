import { useState } from "react";
import { Link } from "react-router-dom";
import { departments, years } from "../utils/helpers";

const filterStyle = "border border-gray-400 rounded p-1 bg-white";

function StudentList({ students, deleteStudent }) {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [year, setYear] = useState("");
  const [status, setStatus] = useState("");

  const filtered = students.filter((s) => {
    const text = search.toLowerCase();
    const matchSearch =
      s.name.toLowerCase().includes(text) || s.rollNumber.toLowerCase().includes(text);
    const matchDepartment = department === "" || s.department === department;
    const matchYear = year === "" || s.year === year;
    const matchStatus = status === "" || s.status === status;
    return matchSearch && matchDepartment && matchYear && matchStatus;
  });

  function handleDelete(student) {
    if (window.confirm("Delete " + student.name + "?")) {
      deleteStudent(student.studentId);
    }
  }

  return (
    <div>
      <h2 className="font-bold text-xl mb-4">Students</h2>

      <div className="flex flex-wrap gap-3 mb-4">
        <input
          className={filterStyle}
          type="text"
          placeholder="Search by name or roll number"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className={filterStyle}
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        >
          <option value="">All Departments</option>
          {departments.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
        <select className={filterStyle} value={year} onChange={(e) => setYear(e.target.value)}>
          <option value="">All Years</option>
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
        <select
          className={filterStyle}
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      <p className="mb-2 text-gray-700">
        Showing {filtered.length} of {students.length} students
      </p>

      <div className="overflow-x-auto">
        <table className="w-full bg-white border border-gray-300 text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="border border-gray-300 p-2">Student ID</th>
              <th className="border border-gray-300 p-2">Name</th>
              <th className="border border-gray-300 p-2">Roll No</th>
              <th className="border border-gray-300 p-2">Department</th>
              <th className="border border-gray-300 p-2">Year</th>
              <th className="border border-gray-300 p-2">Status</th>
              <th className="border border-gray-300 p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s) => (
              <tr key={s.studentId}>
                <td className="border border-gray-300 p-2">{s.studentId}</td>
                <td className="border border-gray-300 p-2">{s.name}</td>
                <td className="border border-gray-300 p-2">{s.rollNumber}</td>
                <td className="border border-gray-300 p-2">{s.department}</td>
                <td className="border border-gray-300 p-2">{s.year}</td>
                <td
                  className={
                    "border border-gray-300 p-2 " +
                    (s.status === "Active" ? "text-green-700" : "text-gray-600")
                  }
                >
                  {s.status}
                </td>
                <td className="border border-gray-300 p-2 whitespace-nowrap">
                  <Link to={"/students/" + s.studentId} className="text-[#104e64] underline mr-3">
                    View
                  </Link>
                  <Link
                    to={"/students/edit/" + s.studentId}
                    className="text-[#104e64] underline mr-3"
                  >
                    Edit
                  </Link>
                  <button className="text-red-600 underline" onClick={() => handleDelete(s)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td className="border border-gray-300 p-2" colSpan="7">
                  No students found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StudentList;