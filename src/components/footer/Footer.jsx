import {
  Send,
  Heart,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-zinc-200/60 bg-white dark:border-white/10 dark:bg-[#0B1120]">
      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[-10%] top-[-20%] h-[300px] w-[300px] rounded-full bg-violet-500/10 blur-3xl dark:bg-violet-500/20" />

        <div className="absolute bottom-[-20%] right-[-10%] h-[300px] w-[300px] rounded-full bg-cyan-500/10 blur-3xl dark:bg-cyan-500/20" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* TOP */}
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr_1fr_1.2fr]">
          {/* BRAND */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-indigo-500 text-sm font-bold text-white shadow-lg shadow-violet-500/30">
                B
              </div>

              <div>
                <h2 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-white">
                  Blogify
                </h2>

                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  Modern blogging platform
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-sm text-sm leading-7 text-zinc-600 dark:text-zinc-400">
              Share ideas, stories, and knowledge with a beautifully
              crafted modern publishing experience built for creators.
            </p>

            {/* SOCIALS */}
            {/* <div className="mt-6 flex items-center gap-3">
              {[
                Github,
                Twitter,
                Instagram,
                Linkedin,
              ].map((Icon, index) => (
                <button
                  key={index}
                  className="flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-200 bg-white text-zinc-600 transition-all duration-300 hover:-translate-y-[2px] hover:bg-zinc-100 hover:text-zinc-900 dark:border-white/10 dark:bg-[#111827] dark:text-zinc-400 dark:hover:bg-[#172033] dark:hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </button>
              ))}
            </div> */}
          </div>

          {/* LINKS */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-900 dark:text-white">
              Platform
            </h3>

            <div className="mt-5 space-y-3">
              {[
                "Home",
                "Trending",
                "Categories",
                "Articles",
                "Authors",
              ].map((item) => (
                <a
                  key={item}
                  href="/"
                  className="block text-sm text-zinc-600 transition-all duration-300 hover:translate-x-1 hover:text-violet-600 dark:text-zinc-400 dark:hover:text-violet-400"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* RESOURCES */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-900 dark:text-white">
              Resources
            </h3>

            <div className="mt-5 space-y-3">
              {[
                "Help Center",
                "Privacy Policy",
                "Terms & Conditions",
                "Contact",
                "Support",
              ].map((item) => (
                <a
                  key={item}
                  href="/"
                  className="block text-sm text-zinc-600 transition-all duration-300 hover:translate-x-1 hover:text-violet-600 dark:text-zinc-400 dark:hover:text-violet-400"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* NEWSLETTER */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-900 dark:text-white">
              Stay Updated
            </h3>

            <p className="mt-5 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
              Get the latest articles, trends, and updates delivered
              directly to your inbox.
            </p>

            {/* INPUT */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <div className="relative flex-1">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="h-12 w-full rounded-2xl border border-zinc-200 bg-zinc-100/80 px-4 text-sm text-zinc-700 outline-none transition-all duration-300 placeholder:text-zinc-400 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10 dark:border-white/10 dark:bg-[#111827] dark:text-zinc-200 dark:placeholder:text-zinc-500 dark:focus:bg-[#172033]"
                />
              </div>

              <button className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-indigo-500 px-5 text-sm font-medium text-white shadow-lg shadow-violet-500/20 transition-all duration-300 hover:-translate-y-[2px] hover:shadow-violet-500/40">
                <Send className="h-4 w-4" />
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-zinc-200/60 pt-6 dark:border-white/10 sm:flex-row">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            © 2026 Blogify. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
            Crafted with
            <Heart className="h-4 w-4 fill-red-500 text-red-500" />
            using React & Tailwind CSS
          </div>
        </div>
      </div>
    </footer>
  );
}