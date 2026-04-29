function StudentRow({ student, onScoreChange, onDeleteStudent }) {
  const isPassed = student.score >= 40;

  const handleScoreInput = (event) => {
    const nextValue = event.target.value;

    if (nextValue === "") {
      onScoreChange(student.id, 0);
      return;
    }

    const numericValue = Number(nextValue);
    if (Number.isNaN(numericValue)) return;

    const boundedScore = Math.max(0, Math.min(100, numericValue));
    onScoreChange(student.id, boundedScore);
  };

  return (
    <tr className="border-b border-slate-100 transition hover:bg-slate-50">
      <td className="px-4 py-3 font-medium text-slate-700">{student.name}</td>
      <td className="px-4 py-3">
        <input
          type="number"
          min="0"
          max="100"
          value={student.score}
          onChange={handleScoreInput}
          className="w-24 rounded-lg border border-slate-300 px-2 py-1 text-center outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />
      </td>
      <td className="px-4 py-3">
        <span
          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
            isPassed
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {isPassed ? "Pass" : "Fail"}
        </span>
      </td>
      <td className="px-4 py-3">
        <button
          type="button"
          onClick={() => onDeleteStudent(student.id)}
          className="rounded-lg bg-red-500 px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-red-600 focus:ring-2 focus:ring-red-300 focus:outline-none"
        >
          Delete Student
        </button>
      </td>
    </tr>
  );
}

export default StudentRow;
