import { useState } from "react";
import {
  Menu,
  Search,
  X,
} from "lucide-react";
import { useTheme } from "../../hooks/useTheme";
import Logo from "../ui/Logo";
import Input from "../ui/Input";
import ThemeButton from "../ui/ThemeButton";
import HeaderNav from "./HeaderNav";
import authServices from "../../appwrite/auth";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../features/auth/slices/authSlice";
import UserDropdown from "./UserDropdown";
import Button from "../ui/Button";
import { useNavigate } from "react-router";



export default function Header() {
  const [mobileMenu, setMobileMenu] = useState(false);

  const nevigate = useNavigate()

  const {darkMode, handleTheme} = useTheme()

  const authStatus = useSelector(state=> state.auth.status)

  const userData = useSelector(state=> state.auth.userData)
  
  const dispatch = useDispatch()


  const logoutHandler = ()=>{
    authServices.logout().then(()=>{
      dispatch(logout())
    })
  }

  return (
    <>
      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[-10%] top-[-10%] h-[400px] w-[400px] rounded-full bg-violet-500/10 blur-3xl dark:bg-violet-500/20" />

        <div className="absolute bottom-[-10%] right-[-10%] h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-3xl dark:bg-cyan-500/20" />
      </div>

      <header className="sticky top-0 z-50 border-b border-zinc-200/60 bg-white/70 backdrop-blur-2xl dark:border-white/10 dark:bg-[#0B1120]/70">
        <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-3 sm:px-5 lg:px-8">
          {/* LEFT */}
          <div className="flex items-center gap-3 lg:gap-10">
            {/* MOBILE MENU */}
            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="flex h-10 w-10 items-center justify-center rounded-2xl border border-zinc-200 bg-white text-zinc-700 transition-all duration-300 hover:bg-zinc-100 dark:border-white/10 dark:bg-[#111827] dark:text-zinc-300 dark:hover:bg-[#172033] md:hidden"
            >
              {mobileMenu ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>

            {/* LOGO */}
            <Logo/>

            {/* DESKTOP NAV */}
            <HeaderNav variant="desktop" />
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* SEARCH */}
            <Input size="md" containerClass="hidden xl:block" leftIcon={Search} placeholder="Search articles..."/>
            

            {/* THEME */}
             <ThemeButton handleTheme = {handleTheme} darkMode={darkMode}/> 
            

            {/* NOTIFICATION */}
            {/* <button className="hidden h-10 w-10 items-center justify-center rounded-2xl border border-zinc-200 bg-white text-zinc-500 transition-all duration-300 hover:-translate-y-[1px] hover:bg-zinc-100 hover:text-zinc-900 dark:border-white/10 dark:bg-[#111827] dark:text-zinc-300 dark:hover:bg-[#172033] dark:hover:text-white sm:flex">
              <Bell className="h-4 w-4" />
            </button> */}

            {/* PROFILE */}
            {
              authStatus 
              ? <UserDropdown userData={userData} logoutHandler={logoutHandler} /> 
              :<Button onClick={()=>nevigate("/login")} varient="primary" size="md" className="shrink-0">Sign In</Button>
            }
            
          </div>
        </nav>

        {/* MOBILE MENU */}
        <div
          className={`overflow-hidden transition-all duration-300 md:hidden ${
            mobileMenu ? "max-h-[500px]" : "max-h-0"
          }`}
        >
          <div className="space-y-4 border-t border-zinc-200 bg-white/80 px-4 py-5 backdrop-blur-2xl dark:border-white/10 dark:bg-[#111827]/90">
            {/* MOBILE SEARCH */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />

              <input
                type="text"
                placeholder="Search articles..."
                className="h-11 w-full rounded-2xl border border-zinc-200 bg-zinc-100 pl-11 pr-4 text-sm outline-none transition-all duration-300 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:border-white/10 dark:bg-[#172033] dark:text-white"
              />
            </div>

            {/* MOBILE LINKS */}
            <HeaderNav variant="mobile" onNavigate={() => setMobileMenu(false)} />
          </div>
        </div>
      </header>
    </>
  );
}
