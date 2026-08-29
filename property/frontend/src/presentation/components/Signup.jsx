const Signup = () => {
  return (
    <main className="min-h-screen bg-black flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">

        {/* Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white text-black text-2xl font-bold shadow-lg shadow-indigo-600/30">
            P
          </div>

          <h1 className="text-3xl font-bold text-white mt-5">
            Create Account
          </h1>

          <p className="text-slate-400 mt-2">
            Join us and start exploring properties
          </p>
        </div>

        {/* Signup Card */}
        <div className="bg-white/[0.06] backdrop-blur-xl border border-white/10 rounded-3xl p-7 shadow-2xl">

          {/* Name */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full px-4 py-3.5 rounded-xl bg-slate-900/70 border border-slate-700 text-white placeholder:text-slate-500 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          {/* Email */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Email Address
            </label>

            <input
              type="email"
              placeholder="you@example.com"
              className="w-full px-4 py-3.5 rounded-xl bg-slate-900/70 border border-slate-700 text-white placeholder:text-slate-500 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          {/* Password */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Password
            </label>

            <input
              type="password"
              placeholder="Create a strong password"
              className="w-full px-4 py-3.5 rounded-xl bg-slate-900/70 border border-slate-700 text-white placeholder:text-slate-500 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          {/* Confirm Password */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Confirm Password
            </label>

            <input
              type="password"
              placeholder="Confirm your password"
              className="w-full px-4 py-3.5 rounded-xl bg-slate-900/70 border border-slate-700 text-white placeholder:text-slate-500 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          {/* Terms */}
          <div className="flex items-start gap-3 mb-6">
            <input
              type="checkbox"
              className="w-4 h-4 mt-0.5 accent-indigo-600"
            />

            <p className="text-sm text-slate-400">
              I agree to the{" "}
              <button className="text-indigo-400 hover:text-indigo-300">
                Terms of Service
              </button>{" "}
              and{" "}
              <button className="text-indigo-400 hover:text-indigo-300">
                Privacy Policy
              </button>
            </p>
          </div>

          {/* Signup Button */}
          <button className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] text-white font-semibold transition-all shadow-lg shadow-indigo-600/20">
            Create Account
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 my-7">
            <div className="h-px bg-slate-700 flex-1" />

            <span className="text-xs text-slate-500 uppercase">
              Or continue with
            </span>

            <div className="h-px bg-slate-700 flex-1" />
          </div>

          {/* Social Signup */}
          <div className="grid grid-cols-2 gap-3">
            <button className="py-3 rounded-xl border border-slate-700 bg-slate-900/50 text-slate-300 hover:bg-slate-800 transition">
              Google
            </button>

            <button className="py-3 rounded-xl border border-slate-700 bg-slate-900/50 text-slate-300 hover:bg-slate-800 transition">
              GitHub
            </button>
          </div>

          {/* Login */}
          <p className="text-center text-sm text-slate-400 mt-7">
            Already have an account?{" "}
            <button className="text-indigo-400 hover:text-indigo-300 font-medium">
              Login
            </button>
          </p>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-slate-600 mt-6">
          © 2026 PropertyHub. All rights reserved.
        </p>

      </div>
    </main>
  );
};

export default Signup;