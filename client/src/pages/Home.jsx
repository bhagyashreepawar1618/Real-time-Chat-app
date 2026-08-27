function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-indigo-600/20 blur-[120px] rounded-full pointer-events-none" />

      {/* Hero */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-7 rounded-full border border-indigo-500/20 bg-indigo-500/10 text-indigo-300 text-sm">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              Real-time messaging
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
              Talk.
              <br />
              Connect.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                Instantly.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
              A simple and powerful real-time chat experience. Connect with your
              friends, share messages and stay connected — all in one place.
            </p>

            {/* CTA */}
            <div className="flex flex-wrap gap-4 mt-9">
              <button className="px-7 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-semibold transition shadow-xl shadow-indigo-600/20">
                Get Started
              </button>

              <button className="px-7 py-3.5 rounded-xl border border-slate-700 hover:bg-slate-800 font-semibold transition">
                Login
              </button>
            </div>

            {/* Small trust text */}
            <p className="mt-6 text-sm text-slate-500">
              Fast • Secure • Real-time
            </p>
          </div>

          {/* Chat Preview */}
          <div className="relative">
            {/* Glow */}
            <div className="absolute inset-0 bg-indigo-600/20 blur-3xl rounded-full" />

            <div className="relative bg-slate-900/90 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden">
              {/* Chat Header */}
              <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center font-bold">
                    A
                  </div>

                  <div>
                    <p className="font-semibold text-sm">Alex</p>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 bg-emerald-400 rounded-full" />
                      <span className="text-xs text-emerald-400">Online</span>
                    </div>
                  </div>
                </div>

                <span className="text-slate-500">•••</span>
              </div>

              {/* Messages */}
              <div className="p-5 space-y-4 h-[330px]">
                <div className="flex">
                  <div className="max-w-[75%] bg-slate-800 rounded-2xl rounded-tl-sm px-4 py-3">
                    <p className="text-sm text-slate-200">
                      Hey! How are you doing? 👋
                    </p>
                    <span className="text-[10px] text-slate-500">10:42 PM</span>
                  </div>
                </div>

                <div className="flex justify-end">
                  <div className="max-w-[75%] bg-indigo-600 rounded-2xl rounded-tr-sm px-4 py-3">
                    <p className="text-sm">
                      I'm good! Working on my new project 🚀
                    </p>
                    <span className="text-[10px] text-indigo-200">
                      10:43 PM ✓✓
                    </span>
                  </div>
                </div>

                <div className="flex">
                  <div className="max-w-[75%] bg-slate-800 rounded-2xl rounded-tl-sm px-4 py-3">
                    <p className="text-sm text-slate-200">
                      That's awesome! Tell me about it.
                    </p>
                  </div>
                </div>

                <div className="flex justify-end">
                  <div className="max-w-[75%] bg-indigo-600 rounded-2xl rounded-tr-sm px-4 py-3">
                    <p className="text-sm">
                      It's a real-time chat application 😭🔥
                    </p>
                  </div>
                </div>
              </div>

              {/* Input */}
              <div className="p-4 border-t border-slate-800">
                <div className="flex items-center gap-3 bg-slate-800 rounded-xl px-4 py-3">
                  <span className="text-slate-500 text-sm flex-1">
                    Type a message...
                  </span>
                  <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                    ↑
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <section className="mt-28">
          <div className="text-center mb-12">
            <p className="text-indigo-400 text-sm font-semibold uppercase tracking-wider">
              Everything you need
            </p>

            <h2 className="mt-3 text-3xl sm:text-4xl font-bold">
              Chat without limits.
            </h2>

            <p className="mt-4 text-slate-400">
              Built for conversations that happen in real time.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500/40 transition">
              <div className="w-11 h-11 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-5">
                ⚡
              </div>

              <h3 className="text-lg font-semibold mb-2">Real-time Messages</h3>

              <p className="text-sm leading-6 text-slate-400">
                Send and receive messages instantly with real-time
                communication.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500/40 transition">
              <div className="w-11 h-11 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-5">
                ●
              </div>

              <h3 className="text-lg font-semibold mb-2">Online Presence</h3>

              <p className="text-sm leading-6 text-slate-400">
                Know who's online and stay connected with your conversations.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500/40 transition">
              <div className="w-11 h-11 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center mb-5">
                🔒
              </div>

              <h3 className="text-lg font-semibold mb-2">Private & Secure</h3>

              <p className="text-sm leading-6 text-slate-400">
                Your conversations stay private with secure authentication.
              </p>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="mt-28 text-center">
          <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-indigo-600/20 to-purple-600/10 px-6 py-16">
            <h2 className="text-3xl sm:text-4xl font-bold">
              Ready to start chatting?
            </h2>

            <p className="mt-4 text-slate-400">
              Create your account and start connecting instantly.
            </p>

            <button className="mt-7 px-7 py-3.5 rounded-xl bg-white text-slate-950 font-semibold hover:bg-slate-200 transition">
              Create Account
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;
