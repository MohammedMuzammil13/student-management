import { subjects, getTotal, getAverage, getPercentage, getStatus } from "../utils/helpers";

function Performance({ students }) {
  return (
    <div>
      <h2 className="font-bold text-xl mb-4">Academic Performance</h2>

      <div className="overflow-x-auto">
        <table className="w-full bg-white border border-gray-300 text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="border border-gray-300 p-2">Student ID</th>
              <th className="border border-gray-300 p-2">Name</th>
              {subjects.map((subject) => (
                <th key={subject} className="border border-gray-300 p-2">
                  {subject}
                </th>
              ))}
              <th className="border border-gray-300 p-2">Total</th>
              <th className="border border-gray-300 p-2">Average</th>
              <th className="border border-gray-300 p-2">Percentage</th>
              <th className="border border-gray-300 p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.studentId}>
                <td className="border border-gray-300 p-2">{s.studentId}</td>
                <td className="border border-gray-300 p-2">{s.name}</td>
                {s.marks.map((mark, index) => (
                  <td key={index} className="border border-gray-300 p-2">
                    {mark}
                  </td>
                ))}
                <td className="border border-gray-300 p-2">{getTotal(s)}</td>
                <td className="border border-gray-300 p-2">{getAverage(s).toFixed(1)}</td>
                <td className="border border-gray-300 p-2">{getPercentage(s).toFixed(1)}%</td>
                <td className="border border-gray-300 p-2">{getStatus(getPercentage(s))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Performance;