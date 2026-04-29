import { useState } from "react";

function AddStudentForm({ onAddStudent }) {
  const [name, setName] = useState("");
  const [score, setScore] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const numericScore = Number(score);

    if (!trimmedName || score === "") {
      setError("Name and score are required.");
      return;
    }

    if (Number.isNaN(numericScore) || numericScore < 0 || numericScore > 100) {
      setError("Score must be a number between 0 and 100.");
      return;
    }

    onAddStudent({ name: trimmedName, score: numericScore });
    setName("");
    setScore("");
    setError("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white p-5 shadow-md transition hover:shadow-lg"
    >
      <h2 className="mb-4 text-xl font-bold text-slate-800">Add New Student</h2>

      <div className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-semibold text-slate-600">
            Student Name
          </label>
          <input
            type="text"
            placeholder="Enter full name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold text-slate-600">
            Score (0-100)
          </label>
          <input
            type="number"
            min="0"
            max="100"
            placeholder="Enter score"
            value={score}
            onChange={(event) => setScore(event.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </div>
      </div>

      {error && (
        <p className="mt-3 rounded-lg bg-red-100 px-3 py-2 text-sm font-medium text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="mt-4 w-full rounded-xl bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-700 focus:ring-2 focus:ring-blue-300 focus:outline-none"
      >
        Add Student
      </button>
    </form>
  );
}

export default AddStudentForm;
