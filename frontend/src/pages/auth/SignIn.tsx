import { useForm } from "react-hook-form"
import { useAuthContext } from "../../context/AuthContext"
import type { SignInForm } from "../../types/Auth"
import { Link } from "react-router-dom"

export default function SignIn() {
    const { signIn } = useAuthContext()

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting }
    } = useForm<SignInForm>()

    const onSubmit = async (data: SignInForm) => {
        try {
            await signIn(data.email, data.password)
        } catch (error) {
            console.error(error)
            setError("root", { message: "Sign in failed. Please try again" })
        }
    }

    const label = "block text-sm font-semibold text-slate-700"
    const input =
        "mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#503cfa] focus:outline-none focus:ring-2 focus:ring-[#503cfa]/30"
    const fieldError = "mt-1 text-xs text-red-600"
    
    return (
        <main className="mx-auto my-10 w-full max-w-md rounded-xl border border-slate-200 bg-white p-8 shadow-[6px_6px_0_#eeecff]">
            <h1 className="mb-6 text-3xl font-extrabold tracking-tight text-[#2b1fa8]">Sign In</h1>
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
                <div>
                    <label htmlFor="email" className={label}>Email</label>
                    <input
                        id="email"
                        type="email"
                        className={input}
                        placeholder="your@email.com"
                        {...register("email", {
                            required: "Email is required",
                            pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email address" }
                        })}
                    />
                    {errors.email && <p className={fieldError}>{errors.email.message}</p>}
                </div>

                <div>
                    <label htmlFor="password" className={label}>Password</label>
                    <input
                        id="password"
                        type="password"
                        className={input}
                        placeholder="••••••••"
                        {...register("password", { required: "Password is required" })}
                    />
                    {errors.password && <p className={fieldError}>{errors.password.message}</p>}
                </div>

                {errors.root && <p className="text-center text-sm text-red-600">{errors.root.message}</p>}

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full cursor-pointer rounded-md bg-[#503cfa] px-6 py-3 font-semibold text-white shadow-[4px_4px_0_#2b1fa8] transition-transform hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_#2b1fa8] focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-[#503cfa] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
                >
                    {isSubmitting ? "Signing in..." : "Sign In"}
                </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-600">
                New here?{" "}
                <Link to="/register" className="font-semibold text-[#503cfa] underline-offset-4 hover:underline">
                    Create an account
                </Link>
            </p>
        </main>
    )
}