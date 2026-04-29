import StudentRow from "./StudentRow";

function StudentTable({ students, onScoreChange, onDeleteStudent, onResetScores }) {
  return (
    <section className="rounded-2xl bg-white p-5 shadow-md">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-xl font-bold text-slate-800">Student Records</h2>
        <button
          type="button"
          onClick={onResetScores}
          className="rounded-xl bg-slate-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 focus:ring-2 focus:ring-slate-300 focus:outline-none"
        >
          Reset Scores
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="bg-slate-100 text-left text-sm uppercase tracking-wide text-slate-600">
              <th className="px-4 py-3">Student Name</th>
              <th className="px-4 py-3">Score</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.length > 0 ? (
              students.map((student) => (
                <StudentRow
                  key={student.id}
                  student={student}
                  onScoreChange={onScoreChange}
                  onDeleteStudent={onDeleteStudent}
                />
              ))
            ) : (
              <tr>
                <td className="px-4 py-6 text-center text-slate-500" colSpan="4">
                  No students found. Try a different search or add a new student.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default StudentTable;
