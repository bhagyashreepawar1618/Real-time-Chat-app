function Header() {
  return (
    <>
      {/* Navbar */}
      <nav className="relative z-10 max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.938L3 20l1.938-4.745A7.926 7.926 0 013 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
          </div>

          <span className="text-xl font-bold tracking-tight">
            Chat<span className="text-indigo-400">Flow</span>
          </span>
        </div>

        {/* Auth Buttons */}
        <div className="flex items-center gap-3">
          <button className="px-5 py-2.5 text-sm font-medium text-slate-300 hover:text-white transition">
            Home
          </button>
          <button className="px-5 py-2.5 text-sm font-medium text-slate-300 hover:text-white transition">
            Login
          </button>

          <button className="px-5 py-2.5 rounded-xl bg-white text-slate-950 text-sm font-semibold hover:bg-slate-200 transition shadow-lg">
            Register
          </button>
        </div>
      </nav>
    </>
  );
}

export default Header;
