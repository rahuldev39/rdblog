import { useState } from "react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Mail,
  Lock,
} from "lucide-react";
import Input from "../../../components/ui/Input";
import Checkboxe from "../../../components/ui/Checkboxe";
import Button from "../../../components/ui/Button";
import { useForm } from "react-hook-form";
import authServices from "../../../appwrite/auth";
import { useDispatch } from "react-redux";
import { login } from "../slices/authSlice";
import { useNavigate } from "react-router";

const AUTH_SESSION_KEY = "blogify-auth-session"

export default function Login() {
  const nevigate = useNavigate()
  const dispatch = useDispatch()
  const [showPassword, setShowPassword] = useState(false);
  const [checked, setChecked] = useState(false);
  const {register, handleSubmit,formState: { errors }} = useForm();
  const [apiError,setApiError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleShowPassword = ()=>{
      setShowPassword(!showPassword)
  }

  const onSubmit = async (data) =>{
    setApiError("");
    setLoading(true);
    try{
      await authServices.login(data);
      const user = await authServices.getCurrentUser();
      localStorage.setItem(AUTH_SESSION_KEY, "true")
      dispatch(login({ userData: user }))
      nevigate("/")
    }catch(error){
      setApiError(error.message);
    }finally{
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-8 rounded-[32px] border border-zinc-200/60 bg-white/70 p-6 shadow-2xl shadow-zinc-200/40 backdrop-blur-2xl dark:border-white/10 dark:bg-[#111827]/80 dark:shadow-black/20 sm:p-8">
      {/* MOBILE LOGO */}
      <div className=" flex items-center gap-3 lg:hidden">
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

      {/* HEADER */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
          Welcome back
        </h2>

        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
        Don’t have an account?{" "}
        <button onClick={()=>nevigate('/register')} className="font-semibold text-violet-600 transition-colors hover:text-violet-500 dark:text-violet-400">
          Create account
        </button>
      </p>
      </div>

        {/* ERRORS */}
       {apiError && (
          <div
            className="
              rounded-xl
              border
              border-red-500/30
              bg-red-500/10
              px-4
              py-3
              text-sm
              text-red-400
            "
          >
            {apiError}
          </div>
        )}  

      {/* FORM */}
      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        {/* EMAIL */}
        <Input 
        lable="Email Address" 
        type="email" 
        leftIcon={Mail}  
        placeholder="Enter your email"
        error={errors.email?.message}
        {...register('email',{
          required : 'Email is required',
          pattern : {
            value : /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message : "Enter valid email"
          }
        })} />
        
        {/* PASSWORD */}
        <Input 
        lable="Password" 
        type={showPassword ? "text" : "password"}   
        placeholder="Enter your password" 
        leftIcon={Lock} 
        rightIcon={showPassword ? EyeOff : Eye} 
        onRightIconClick={handleShowPassword}
        error = {errors.password?.message}
        {...register('password',{
          required : 'password is required',
          minLength : {
            value : 8,
            message : 'Minimum 8 characters required'
          }
        })}
        />
        

        {/* REMEMBER */}
        <Checkboxe  checked={checked} onChange={(e) => setChecked(e.target.checked)} label="Remember me" />

        {/* BUTTON */}
        <Button type="submit" varient='primary' size='lg' className="w-full" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Button>
      
      </form>

      {/* DIVIDER */}
      {/* <div className="relative my-7">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-zinc-200 dark:border-white/10" />
        </div>

        <div className="relative flex justify-center">
          <span className="bg-white px-4 text-sm text-zinc-500 dark:bg-[#111827] dark:text-zinc-400">
            Or continue with
          </span>
        </div>
      </div> */}

 
      {/* <div className="grid grid-cols-1 gap-3">
        <Button varient="secondary" size="lg" className="w-full">
            <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
          >
            <path
              fill="currentColor"
              d="M21.35 11.1H12v2.98h5.37c-.23 1.5-1.93 4.4-5.37 4.4c-3.24 0-5.88-2.68-5.88-5.98s2.64-5.98 5.88-5.98c1.85 0 3.1.79 3.81 1.47l2.6-2.52C16.76 3.98 14.6 3 12 3C7.03 3 3 7.03 3 12s4.03 9 9 9c5.19 0 8.63-3.64 8.63-8.77c0-.59-.06-1.03-.14-1.48"
            />
          </svg>

          Google
        </Button>
      </div> */}
    </div>
  );
}
