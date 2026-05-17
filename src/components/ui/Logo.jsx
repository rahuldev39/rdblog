function Logo() {
  return (
    <a href="/" className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-indigo-500 text-sm font-bold text-white shadow-lg shadow-violet-500/30">
        B
        </div>

        <div className="hidden sm:block">
        <h1 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-white">
            Blogify
        </h1>

        <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Modern Blogging Platform
        </p>
        </div>
    </a>
  )
}

export default Logo
