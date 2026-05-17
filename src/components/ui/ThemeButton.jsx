import {
  Moon,
  Sun,
} from "lucide-react";

function ThemeButton({handleTheme,darkMode}) {
  return (
    <button
        onClick={handleTheme}
        className="flex shrink-0 h-10 w-10 items-center justify-center rounded-2xl border border-zinc-200 bg-white text-zinc-500 transition-all duration-300 hover:-translate-y-[1px] hover:bg-zinc-100 hover:text-zinc-900 dark:border-white/10 dark:bg-[#111827] dark:text-zinc-300 dark:hover:bg-[#172033] dark:hover:text-white"
    >
        {darkMode ? (
        <Sun className="h-4 w-4" />
        ) : (
        <Moon className="h-4 w-4" />
        )}
    </button>
  )
}

export default ThemeButton
