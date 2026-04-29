import { useState } from "react";
import AddStudentForm from "./components/AddStudentForm";
import Header from "./components/Header";
import StudentTable from "./components/StudentTable";

const initialStudents = [
  { id: 1, name: "Aarav Sharma", score: 84 },
  { id: 2, name: "Riya Gupta", score: 36 },
  { id: 3, name: "Kabir Mehta", score: 67 },
  { id: 4, name: "Ananya Singh", score: 92 },
];

function App() {
  const [students, setStudents] = useState(initialStudents);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("highest");

  const handleAddStudent = (newStudent) => {
    setStudents((prevStudents) => [
      ...prevStudents,
      { ...newStudent, id: Date.now() },
    ]);
  };

  const handleScoreChange = (id, nextScore) => {
    setStudents((prevStudents) =>
      prevStudents.map((student) =>
        student.id === id ? { ...student, score: nextScore } : student
      )
    );
  };

  const handleDeleteStudent = (id) => {
    setStudents((prevStudents) =>
      prevStudents.filter((student) => student.id !== id)
    );
  };

  const handleResetScores = () => {
    setStudents((prevStudents) =>
      prevStudents.map((student) => ({ ...student, score: 0 }))
    );
  };

  const filteredAndSortedStudents = students
    .filter((student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) =>
      sortOrder === "highest" ? b.score - a.score : a.score - b.score
    );

  const totalStudents = students.length;
  const passedStudents = students.filter((student) => student.score >= 40).length;
  const failedStudents = totalStudents - passedStudents;
  const averageScore = totalStudents
    ? (
        students.reduce((total, student) => total + student.score, 0) / totalStudents
      ).toFixed(1)
    : "0.0";

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <Header />

      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl bg-white p-5 shadow-md transition hover:-translate-y-1 hover:shadow-lg">
            <p className="text-sm font-medium text-slate-500">Total Students</p>
            <p className="mt-2 text-3xl font-bold text-blue-600">{totalStudents}</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-md transition hover:-translate-y-1 hover:shadow-lg">
            <p className="text-sm font-medium text-slate-500">Passed Students</p>
            <p className="mt-2 text-3xl font-bold text-green-600">{passedStudents}</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-md transition hover:-translate-y-1 hover:shadow-lg">
            <p className="text-sm font-medium text-slate-500">Failed Students</p>
            <p className="mt-2 text-3xl font-bold text-red-600">{failedStudents}</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-md transition hover:-translate-y-1 hover:shadow-lg">
            <p className="text-sm font-medium text-slate-500">Average Score</p>
            <p className="mt-2 text-3xl font-bold text-slate-700">{averageScore}</p>
          </div>
        </section>

        <section className="mb-6 grid gap-6 lg:grid-cols-[1fr_2fr]">
          <AddStudentForm onAddStudent={handleAddStudent} />

          <div className="rounded-2xl bg-white p-5 shadow-md">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="w-full md:max-w-sm">
                <label className="mb-1 block text-sm font-semibold text-slate-600">
                  Search Student
                </label>
                <input
                  type="text"
                  placeholder="Type student name..."
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
              </div>

              <div className="w-full md:max-w-xs">
                <label className="mb-1 block text-sm font-semibold text-slate-600">
                  Sort by Score
                </label>
                <select
                  value={sortOrder}
                  onChange={(event) => setSortOrder(event.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                >
                  <option value="highest">Highest to Lowest</option>
                  <option value="lowest">Lowest to Highest</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        <StudentTable
          students={filteredAndSortedStudents}
          onScoreChange={handleScoreChange}
          onDeleteStudent={handleDeleteStudent}
          onResetScores={handleResetScores}
        />
      </main>
    </div>
  );
}

export default App;
