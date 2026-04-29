function Header() {
  return (
    <header className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 px-4 py-10 text-white shadow-lg">
      <div className="absolute -left-10 top-6 h-36 w-36 animate-pulse rounded-full bg-white/10 blur-2xl" />
      <div className="absolute -right-12 bottom-3 h-36 w-36 animate-pulse rounded-full bg-green-300/20 blur-2xl" />

      <div className="relative mx-auto max-w-6xl text-center">
        <h1 className="animate-float text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
          Student Scoreboard Dashboard
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-blue-100 sm:text-base">
          Track marks, identify pass/fail status instantly, and manage classroom
          performance with a modern dashboard.
        </p>
      </div>
    </header>
  );
}

export default Header;
