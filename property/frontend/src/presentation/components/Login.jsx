const Login = () => {
  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        {/* Logo / Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-600 text-white text-2xl font-bold shadow-lg shadow-indigo-600/30">
            P
          </div>

          <h1 className="text-3xl font-bold text-white mt-5">
            Welcome Back
          </h1>

          <p className="text-slate-400 mt-2">
            Login to continue to your account
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white/[0.06] backdrop-blur-xl border border-white/10 rounded-3xl p-7 shadow-2xl">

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
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-300">
                Password
              </label>

              <button className="text-sm text-indigo-400 hover:text-indigo-300 transition">
                Forgot password?
              </button>
            </div>

            <div className="relative">
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3.5 pr-12 rounded-xl bg-slate-900/70 border border-slate-700 text-white placeholder:text-slate-500 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />

              <button className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                👁
              </button>
            </div>
          </div>

          {/* Remember */}
          <div className="flex items-center gap-2 mb-6">
            <input
              type="checkbox"
              className="w-4 h-4 accent-indigo-600"
            />

            <span className="text-sm text-slate-400">
              Remember me
            </span>
          </div>

          {/* Login Button */}
          <button className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] text-white font-semibold transition-all shadow-lg shadow-indigo-600/20">
            Login
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 my-7">
            <div className="h-px bg-slate-700 flex-1" />
            <span className="text-xs text-slate-500 uppercase">
              Or continue with
            </span>
            <div className="h-px bg-slate-700 flex-1" />
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-3">
            <button className="py-3 rounded-xl border border-slate-700 bg-slate-900/50 text-slate-300 hover:bg-slate-800 transition">
              Google
            </button>

            <button className="py-3 rounded-xl border border-slate-700 bg-slate-900/50 text-slate-300 hover:bg-slate-800 transition">
              GitHub
            </button>
          </div>

          {/* Signup */}
          <p className="text-center text-sm text-slate-400 mt-7">
            Don't have an account?{" "}
            <button className="text-indigo-400 hover:text-indigo-300 font-medium">
              Create account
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

export default Login;