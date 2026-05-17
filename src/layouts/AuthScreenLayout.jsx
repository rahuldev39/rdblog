import { Outlet } from 'react-router'
import {
  Moon,
  Sun,
} from "lucide-react";
import {  useTheme } from '../hooks/useTheme';
function AuthScreenLayout() {
   const { darkMode, handleTheme} = useTheme()
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#fafafa] dark:bg-[#0B1120]">
      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[-10%] top-[-10%] h-[500px] w-[500px] rounded-full bg-violet-500/10 blur-3xl dark:bg-violet-500/20" />

        <div className="absolute bottom-[-10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-3xl dark:bg-cyan-500/20" />
      </div>

      {/* GRID */}
      <div className="relative grid min-h-screen lg:grid-cols-2">
        {/* LEFT SIDE */}
        <div className="relative hidden overflow-hidden border-r border-zinc-200/60 bg-white/40 backdrop-blur-2xl dark:border-white/10 dark:bg-[#111827]/40 lg:flex">
          {/* CONTENT */}
          <div className="relative z-10 flex w-full flex-col justify-between p-14">
            {/* LOGO */}
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-indigo-500 text-sm font-bold text-white shadow-lg shadow-violet-500/30">
                B
              </div>

              <div>
                <h1 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-white">
                  Blogify
                </h1>

                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  Modern Publishing Platform
                </p>
              </div>
            </div>

            {/* HERO CONTENT */}
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-600 dark:text-violet-300">
                ✨ Modern Blogging Experience
              </div>

              <h2 className="mt-8 text-5xl font-bold leading-tight tracking-tight text-zinc-900 dark:text-white">
                Write, publish &
                <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 bg-clip-text text-transparent">
                  {" "}
                  grow your audience
                </span>
              </h2>

              <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
                Create beautiful content with a premium writing
                experience designed for modern creators and teams.
              </p>

              {/* STATS */}
              <div className="mt-10 grid grid-cols-3 gap-4">
                {[
                  {
                    value: "120K+",
                    label: "Writers",
                  },
                  {
                    value: "2M+",
                    label: "Readers",
                  },
                  {
                    value: "50K+",
                    label: "Articles",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-3xl border border-zinc-200/60 bg-white/60 p-5 backdrop-blur-xl dark:border-white/10 dark:bg-[#111827]/70"
                  >
                    <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">
                      {item.value}
                    </h3>

                    <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* FOOTER */}
            <div className="text-sm text-zinc-500 dark:text-zinc-400">
              Trusted by creators worldwide.
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="relative flex items-center justify-center px-5 py-10 sm:px-8">
          {/* THEME BUTTON */}
          <button
            onClick={()=>handleTheme()}
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-200 bg-white/80 text-zinc-600 backdrop-blur-xl transition-all duration-300 hover:-translate-y-[2px] hover:bg-white dark:border-white/10 dark:bg-[#111827]/80 dark:text-zinc-300 dark:hover:bg-[#172033]"
          >
            {darkMode ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" /> 
            )}
          </button>

          {/* LOGIN CARD */}
          <div className="w-full max-w-md">
              <Outlet/>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuthScreenLayout
