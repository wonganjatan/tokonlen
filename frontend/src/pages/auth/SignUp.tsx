import { Link, useNavigate } from "react-router-dom"
import { useAuthContext } from "../../context/AuthContext"
import { useForm } from "react-hook-form"
import type { SignUpForm } from "../../types/Auth"

export default function SignUp() {
    const { signUp } = useAuthContext()
    const navigate = useNavigate()

    const {
        register,
        handleSubmit,
        watch, 
        setError,
        formState: { errors, isSubmitting }
    } = useForm<SignUpForm>()

    const onSubmit = async (data: SignUpForm) => {
        try {
            await signUp(data)
            navigate("/login")  
        } catch (error) {
            console.error(error)
            setError("root", { message: "Sign up failed. Please try again" })
        }
    }

    const label = "block text-sm font-semibold text-slate-700"
    const input =
        "mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#503cfa] focus:outline-none focus:ring-2 focus:ring-[#503cfa]/30"
    const fieldError = "mt-1 text-xs text-red-600"
    
    return (
        <main className="mx-auto my-10 w-full max-w-md rounded-xl border border-slate-200 bg-white p-8 shadow-[6px_6px_0_#eeecff]">
            <h1 className="mb-6 text-3xl font-extrabold tracking-tight text-[#2b1fa8]">Sign Up</h1>
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <label htmlFor="firstName" className={label}>First name</label>
                        <input
                            type="text"
                            id="firstName"
                            className={input}
                            placeholder="John"
                            {...register("firstName", {
                                required: "First name is required",
                                pattern: { value: /^[a-zA-Z' -]+$/, message: "Enter a valid first name" }
                            })}
                        />
                        {errors.firstName && <p className={fieldError}>{errors.firstName.message}</p>}
                    </div>
                    <div>
                        <label htmlFor="lastName" className={label}>Last name</label>
                        <input
                            type="text"
                            id="lastName"
                            className={input}
                            placeholder="Doe"
                            {...register("lastName", {
                                required: "Last name is required",
                                pattern: { value: /^[a-zA-Z' -]+$/, message: "Enter a valid last name" }
                            })}
                        />
                        {errors.lastName && <p className={fieldError}>{errors.lastName.message}</p>}
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <label htmlFor="username" className={label}>Username</label>
                        <input
                            type="text"
                            id="username"
                            className={input}
                            placeholder="johndoe123"
                            {...register("username", { required: "Username is required" })}
                        />
                        {errors.username && <p className={fieldError}>{errors.username.message}</p>}
                    </div>
                    <div>
                        <label htmlFor="email" className={label}>Email</label>
                        <input
                            type="email"
                            id="email"
                            className={input}
                            placeholder="your@email.com"
                            {...register("email", {
                                required: "Email is required",
                                pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email address" }
                            })}
                        />
                        {errors.email && <p className={fieldError}>{errors.email.message}</p>}
                    </div>
                </div>

                <div>
                    <label htmlFor="password" className={label}>Password</label>
                    <input
                        type="password"
                        id="password"
                        className={input}
                        placeholder="••••••••"
                        {...register("password", {
                            required: "Password is required",
                            minLength: { value: 8, message: "Password must be at least 8 characters" },
                            pattern: {
                                value: /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%^&()_+\-=[\]{};':"\\|,.<>/?]).+$/,
                                message: "Use uppercase, lowercase, a number, and a special character"
                            }
                        })}
                    />
                    {errors.password && <p className={fieldError}>{errors.password.message}</p>}
                </div>

                <div>
                    <label htmlFor="confirmPassword" className={label}>Confirm password</label>
                    <input
                        type="password"
                        id="confirmPassword"
                        className={input}
                        placeholder="••••••••"
                        {...register("confirmPassword", {
                            required: "Confirm your password",
                            validate: (value) => value === watch("password") || "Passwords do not match"
                        })}
                    />
                    {errors.confirmPassword && <p className={fieldError}>{errors.confirmPassword.message}</p>}
                </div>

                {errors.root && <p className="text-center text-sm text-red-600">{errors.root.message}</p>}

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full cursor-pointer rounded-md bg-[#503cfa] px-6 py-3 font-semibold text-white shadow-[4px_4px_0_#2b1fa8] transition-transform hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_#2b1fa8] focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-[#503cfa] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
                >
                    {isSubmitting ? "Signing up..." : "Sign Up"}
                </button>

                <p className="text-center text-sm text-slate-600">
                    Already have an account?{" "}
                    <Link to="/login" className="font-semibold text-[#503cfa] underline-offset-4 hover:underline">
                        Login
                    </Link>
                </p>
            </form>
        </main>
    )
}