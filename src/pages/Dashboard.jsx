import { getAverage } from "../utils/helpers";

function Dashboard({ students }) {
  const total = students.length;
  const active = students.filter((s) => s.status === "Active").length;
  const inactive = total - active;
  const averageMarks =
    total === 0 ? 0 : students.reduce((sum, s) => sum + getAverage(s), 0) / total;
  const recent = students.slice(-5).reverse();

  const cards = [
    { label: "Total Students", value: total },
    { label: "Active Students", value: active },
    { label: "Inactive Students", value: inactive },
    { label: "Average Marks", value: averageMarks.toFixed(1) },
  ];

  return (
    <div>
      <h2 className="font-bold text-xl mb-4">Dashboard</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {cards.map((card) => (
          <div key={card.label} className="bg-white border border-gray-300 p-4">
            <p className="text-2xl font-bold">{card.value}</p>
            <p className="text-gray-700">{card.label}</p>
          </div>
        ))}
      </div>

      <h3 className="font-bold mb-2">Recent Registrations</h3>
      <div className="overflow-x-auto">
        <table className="w-full bg-white border border-gray-300 text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="border border-gray-300 p-2">Student ID</th>
              <th className="border border-gray-300 p-2">Name</th>
              <th className="border border-gray-300 p-2">Department</th>
              <th className="border border-gray-300 p-2">Admission Date</th>
            </tr>
          </thead>
          <tbody>
            {recent.map((s) => (
              <tr key={s.studentId}>
                <td className="border border-gray-300 p-2">{s.studentId}</td>
                <td className="border border-gray-300 p-2">{s.name}</td>
                <td className="border border-gray-300 p-2">{s.department}</td>
                <td className="border border-gray-300 p-2">{s.admissionDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;