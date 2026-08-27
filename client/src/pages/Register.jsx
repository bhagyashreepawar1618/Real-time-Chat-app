function Register() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex">
      {/* Left Section */}
      <div
        className="hidden lg:flex lg:w-1/2 relative overflow-hidden
        bg-gradient-to-br from-indigo-600 via-purple-700 to-slate-950
        p-12 flex-col justify-between"
      >
        {/* Glow */}
        <div
          className="absolute -top-32 -left-32 w-96 h-96
          bg-purple-400/20 rounded-full blur-3xl"
        />

        <div className="relative z-10">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl bg-white/10
              backdrop-blur flex items-center justify-center"
            >
              💬
            </div>

            <span className="text-xl font-bold">
              Chat<span className="text-indigo-200">Flow</span>
            </span>
          </div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 max-w-lg">
          <div
            className="mb-6 inline-flex items-center gap-2
            px-3 py-1.5 rounded-full bg-white/10
            border border-white/10 text-sm text-indigo-100"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            Join the conversation
          </div>

          <h1 className="text-5xl font-bold leading-tight">
            Your conversations,
            <br />
            <span className="text-indigo-200">all in one place.</span>
          </h1>

          <p className="mt-6 text-indigo-100/70 text-lg leading-8">
            Create your account and start connecting with people through fast,
            simple and real-time messaging.
          </p>

          {/* Mini features */}
          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-lg bg-white/10
                flex items-center justify-center"
              >
                ⚡
              </div>
              <span className="text-sm text-indigo-100">
                Instant real-time messaging
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-lg bg-white/10
                flex items-center justify-center"
              >
                🟢
              </div>
              <span className="text-sm text-indigo-100">See who's online</span>
            </div>

            <div className="flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-lg bg-white/10
                flex items-center justify-center"
              >
                🔒
              </div>
              <span className="text-sm text-indigo-100">
                Private & secure conversations
              </span>
            </div>
          </div>
        </div>

        <p className="relative z-10 text-sm text-indigo-200/50">
          © 2026 ChatFlow
        </p>
      </div>

      {/* Right Section */}
      <div
        className="w-full lg:w-1/2 flex items-center justify-center
        px-6 py-12"
      >
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-3 mb-12">
            <div
              className="w-10 h-10 rounded-xl bg-indigo-600
              flex items-center justify-center"
            >
              💬
            </div>

            <span className="text-xl font-bold">
              Chat<span className="text-indigo-400">Flow</span>
            </span>
          </div>

          {/* Heading */}
          <div className="mb-8">
            <p className="text-indigo-400 text-sm font-semibold mb-3">
              GET STARTED
            </p>

            <h2 className="text-3xl font-bold">Create your account</h2>

            <p className="mt-2 text-slate-400">
              Join ChatFlow and start chatting instantly.
            </p>
          </div>

          {/* Form */}
          <form className="space-y-5">
            {/* Name */}
            <div>
              <label
                className="block text-sm font-medium
                text-slate-300 mb-2"
              >
                Full name
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                className="w-full px-4 py-3.5 rounded-xl
                  bg-slate-900 border border-slate-800
                  text-white placeholder:text-slate-600
                  outline-none
                  focus:border-indigo-500
                  focus:ring-2 focus:ring-indigo-500/10
                  transition"
              />
            </div>

            {/* Username */}
            <div>
              <label
                className="block text-sm font-medium
                text-slate-300 mb-2"
              >
                Username
              </label>

              <input
                type="text"
                placeholder="@username"
                className="w-full px-4 py-3.5 rounded-xl
                  bg-slate-900 border border-slate-800
                  text-white placeholder:text-slate-600
                  outline-none
                  focus:border-indigo-500
                  focus:ring-2 focus:ring-indigo-500/10
                  transition"
              />
            </div>

            {/* Email */}
            <div>
              <label
                className="block text-sm font-medium
                text-slate-300 mb-2"
              >
                Email address
              </label>

              <input
                type="email"
                placeholder="you@example.com"
                className="w-full px-4 py-3.5 rounded-xl
                  bg-slate-900 border border-slate-800
                  text-white placeholder:text-slate-600
                  outline-none
                  focus:border-indigo-500
                  focus:ring-2 focus:ring-indigo-500/10
                  transition"
              />
            </div>

            {/* Password */}
            <div>
              <label
                className="block text-sm font-medium
                text-slate-300 mb-2"
              >
                Password
              </label>

              <input
                type="password"
                placeholder="Create a strong password"
                className="w-full px-4 py-3.5 rounded-xl
                  bg-slate-900 border border-slate-800
                  text-white placeholder:text-slate-600
                  outline-none
                  focus:border-indigo-500
                  focus:ring-2 focus:ring-indigo-500/10
                  transition"
              />
            </div>

            {/* Terms */}
            <div className="flex items-start gap-3 text-sm">
              <input type="checkbox" className="mt-1 accent-indigo-600" />

              <p className="text-slate-500">
                I agree to the{" "}
                <span className="text-indigo-400 cursor-pointer">Terms</span>{" "}
                and{" "}
                <span className="text-indigo-400 cursor-pointer">
                  Privacy Policy
                </span>
              </p>
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl
                bg-indigo-600 hover:bg-indigo-500
                text-white font-semibold
                shadow-lg shadow-indigo-600/20
                transition"
            >
              Create Account
            </button>
          </form>

          {/* Login */}
          <p className="mt-8 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <span
              className="text-indigo-400 hover:text-indigo-300
              font-medium cursor-pointer"
            >
              Login
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
