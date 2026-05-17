import { useState } from 'react'
import UserDropdownMenu from "./UserDropdownMenu";
import {
  ChevronDown,
} from "lucide-react";
function UserDropdown({logoutHandler,userData}) {
  const [profileOpen, setProfileOpen] = useState(false);
  const displayName = userData?.name || "User";
  const displayEmail = userData?.email || "";

  return (
    <div className="relative shrink-0">
        <button
        onClick={() => setProfileOpen(!profileOpen)}
        className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-1.5 transition-all duration-300 hover:-translate-y-[1px] hover:bg-zinc-100 dark:border-white/10 dark:bg-[#111827] dark:hover:bg-[#172033]"
        >
        <img
            src="https://i.pravatar.cc/100?img=12"
            alt="profile"
            className="h-9 w-9 rounded-xl object-cover"
        />

        {/* DESKTOP USER INFO */}
        <div className="hidden text-left lg:block">
            <p className="text-sm font-medium text-zinc-800 dark:text-zinc-100">
            {displayName}
            </p>

            <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {displayEmail}
            </p>
        </div>

        <ChevronDown
            className={`hidden h-4 w-4 text-zinc-400 transition-transform duration-300 lg:block ${
            profileOpen ? "rotate-180" : ""
            }`}
        />
        </button>

        {/* DROPDOWN */}
        {profileOpen && (
        <UserDropdownMenu userData={userData} logoutHandler={logoutHandler}/>
        )}
    </div>
  )
}

export default UserDropdown
