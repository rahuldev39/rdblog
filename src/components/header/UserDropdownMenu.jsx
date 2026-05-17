import {
  LayoutDashboard,
  LogOut,
  Settings,
  User,
} from "lucide-react";

function UserDropdownMenu({logoutHandler, userData}) {
  const displayName = userData?.name || "User";
  const displayEmail = userData?.email || "";

  return (
    <div className="absolute right-0 mt-3 w-72 overflow-hidden rounded-3xl border border-zinc-200 bg-white/95 p-2 shadow-2xl shadow-black/10 backdrop-blur-2xl dark:border-white/10 dark:bg-[#111827]/95 dark:shadow-black/40">
        {/* USER */}
        <div className="flex items-center gap-3 rounded-2xl p-3">
        <img
            src="https://i.pravatar.cc/100?img=12"
            alt="profile"
            className="h-14 w-14 rounded-2xl object-cover"
        />

        <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">
            {displayName}
            </h3>

            <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {displayEmail}
            </p>
        </div>
        </div>

        <div className="my-2 h-px bg-zinc-200 dark:bg-white/10" />

        {/* MENU */}
        <div className="space-y-1">
        {[
            {
            icon: User,
            label: "Profile",
            },
            {
            icon: LayoutDashboard,
            label: "Dashboard",
            },
            {
            icon: Settings,
            label: "Settings",
            },
        ].map((item) => (
            <button
            key={item.label}
            className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-zinc-600 transition-all duration-300 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-[#172033] dark:hover:text-white"
            >
            <item.icon className="h-4 w-4" />
            {item.label}
            </button>
        ))}

        <div className="my-2 h-px bg-zinc-200 dark:bg-white/10" />

        <button onClick={logoutHandler} className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-red-500 transition-all duration-300 hover:bg-red-50 dark:hover:bg-red-500/10">
            <LogOut className="h-4 w-4" />
            Logout
        </button>
        </div>
    </div>
  )
}

export default UserDropdownMenu
