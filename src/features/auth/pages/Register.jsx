import { useState } from "react";
import {
    ArrowRight,
    Eye,
    EyeOff,
    Mail,
    Lock,
    User,
} from "lucide-react";
import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";
import authServices from "../../../appwrite/auth";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { login } from "../slices/authSlice";

const AUTH_SESSION_KEY = "blogify-auth-session"

function Register() {
    const dispatch = useDispatch();
    const nevigate = useNavigate()
    const [apiError, setApiError] = useState("")
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const { register, handleSubmit, formState: { errors }, getValues } = useForm()

    const handleShowPassword = () => {
        setShowPassword(!showPassword)
    }

    const onSubmit = async (data) => {
        setApiError("");
        setLoading(true)
        try {
            await authServices.createAccount({
                name: data.name,
                email: data.email,
                password: data.password,
            });

            const user = await authServices.getCurrentUser();

            localStorage.setItem(AUTH_SESSION_KEY, "true")
            dispatch(login({ userData: user }));

            nevigate("/");


        } catch (error) {
            setApiError(error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="rounded-[32px] border border-zinc-200/60 bg-white/70 p-6 shadow-2xl shadow-zinc-200/40 backdrop-blur-2xl dark:border-white/10 dark:bg-[#111827]/80 dark:shadow-black/20 sm:p-8">
            {/* MOBILE LOGO */}
            <div className="mb-8 flex items-center gap-3 lg:hidden">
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
                    Already have an account?{" "}
                    <button onClick={() => nevigate('/login')} className="font-semibold text-violet-600 transition-colors hover:text-violet-500 dark:text-violet-400">
                        Login
                    </button>
                </p>
            </div>

            {
                apiError && (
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
                )
            }

            {/* FORM */}
            <form className="mt-8 space-y-5" onSubmit={handleSubmit(onSubmit)}>
                {/* Name */}
                <Input
                    lable="Full Name"
                    leftIcon={User}
                    placeholder="Enter your Full Name"
                    error={errors.name?.message}
                    {...register('name', {
                        required: 'Name is required',
                    })} />

                {/* EMAIL */}
                <Input
                    lable="Email Address"
                    type="email"
                    leftIcon={Mail}
                    placeholder="Enter your email"
                    error={errors.email?.message}
                    {...register('email', {
                        required: 'Email is required',
                        pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Enter valid email"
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
                    error={errors.password?.message}
                    {...register('password', {
                        required: 'password is required',
                        minLength: {
                            value: 8,
                            message: 'Minimum 8 characters required'
                        }
                    })}
                />


                <Input
                    lable="Confirm Password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    leftIcon={Lock}
                    rightIcon={showPassword ? EyeOff : Eye}
                    onRightIconClick={handleShowPassword}
                    error={errors.confirmPassword?.message}
                    {...register('confirmPassword', {
                        required: 'Confirm password is required',
                        validate: (value) => value === getValues("password") || "Passwords do not match"
                    })}
                />

                {/* BUTTON */}
                <Button type="submit" varient='primary' size='lg' className="w-full" disabled={loading}>
                    {loading ? "Signing up..." : "Sign Up"}
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>

            </form>
        </div>
    )
}

export default Register
