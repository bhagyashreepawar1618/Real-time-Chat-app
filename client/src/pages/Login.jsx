function Login() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex">
      {/* Left Section */}
      <div
        className="hidden lg:flex lg:w-[45%] relative overflow-hidden
        bg-slate-900 border-r border-slate-800
        p-12 flex-col justify-between"
      >
        {/* Glow */}
        <div
          className="absolute top-1/2 -left-32
          w-96 h-96 bg-indigo-600/20
          rounded-full blur-3xl"
        />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl
            bg-indigo-600 flex items-center justify-center"
          >
            💬
          </div>

          <span className="text-xl font-bold">
            Chat<span className="text-indigo-400">Flow</span>
          </span>
        </div>

        {/* Center Content */}
        <div className="relative z-10 max-w-md">
          <div
            className="w-14 h-14 rounded-2xl
            bg-indigo-500/10 border border-indigo-500/20
            flex items-center justify-center text-2xl mb-6"
          >
            💬
          </div>

          <h1 className="text-4xl font-bold leading-tight">
            Conversations that
            <span className="text-indigo-400"> move in real time.</span>
          </h1>

          <p className="mt-5 text-slate-400 leading-7">
            Connect with your friends and continue your conversations wherever
            you are.
          </p>

          {/* Status */}
          <div
            className="mt-8 inline-flex items-center gap-3
            px-4 py-3 rounded-xl
            bg-slate-800/70 border border-slate-700"
          >
            <span
              className="w-2.5 h-2.5 rounded-full
              bg-emerald-400 animate-pulse"
            />

            <span className="text-sm text-slate-300">
              Thousands of messages delivered instantly
            </span>
          </div>
        </div>

        <p className="relative z-10 text-sm text-slate-600">© 2026 ChatFlow</p>
      </div>

      {/* Right Section */}
      <div
        className="w-full lg:w-[55%] flex items-center
        justify-center px-6 py-12"
      >
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-3 mb-12">
            <div
              className="w-10 h-10 rounded-xl
              bg-indigo-600 flex items-center justify-center"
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
              WELCOME BACK
            </p>

            <h2 className="text-3xl font-bold">Good to see you again.</h2>

            <p className="mt-2 text-slate-400">
              Login to continue your conversations.
            </p>
          </div>

          {/* Form */}
          <form className="space-y-5">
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
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-slate-300">
                  Password
                </label>

                <button
                  type="button"
                  className="text-xs text-indigo-400
                    hover:text-indigo-300 transition"
                >
                  Forgot password?
                </button>
              </div>

              <input
                type="password"
                placeholder="Enter your password"
                className="w-full px-4 py-3.5 rounded-xl
                  bg-slate-900 border border-slate-800
                  text-white placeholder:text-slate-600
                  outline-none
                  focus:border-indigo-500
                  focus:ring-2 focus:ring-indigo-500/10
                  transition"
              />
            </div>

            {/* Remember */}
            <div className="flex items-center gap-3">
              <input type="checkbox" className="accent-indigo-600" />

              <span className="text-sm text-slate-500">Remember me</span>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl
                bg-indigo-600 hover:bg-indigo-500
                text-white font-semibold
                shadow-lg shadow-indigo-600/20
                transition"
            >
              Login
            </button>
          </form>

          {/* Register */}
          <p className="mt-8 text-center text-sm text-slate-500">
            Don't have an account?{" "}
            <span
              className="text-indigo-400
              hover:text-indigo-300 font-medium cursor-pointer"
            >
              Create an account
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
