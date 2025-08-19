import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FiEye, FiEyeOff } from "react-icons/fi";

const schema = z.object({
  email: z
    .string()
    .min(1, "Email je obavezan.")
    .email("Unesite ispravan email."),
  password: z.string().min(6, "Lozinka mora imati najmanje 6 znakova."),
});

type FormValues = z.infer<typeof schema>;

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
    mode: "onBlur",
  });

  const onSubmit = async (values: FormValues) => {
    try {
      await login(values.email.trim(), values.password);
      toast.success("Prijava uspješna.");
      navigate("/home/articles");
    } catch (err: any) {
      toast.error("Neispravni kredencijali.");
    }
  };

  return (
    <div className="min-h-screen w-screen flex items-center justify-center bg-gradient-to-br from-emerald-800 to-emerald-950">
      <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-8 w-full max-w-md border border-white/20">
        <h1 className="text-3xl font-bold text-center text-emerald-700 mb-8">
          Login
        </h1>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
          noValidate
        >
          {/* Email */}
          <div>
            <input
              type="email"
              placeholder="Email"
              autoComplete="username"
              {...register("email")}
              className={`w-full px-4 py-3 rounded-lg border bg-white/80 focus:bg-white outline-none transition-all
                ${
                  errors.email
                    ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-500"
                    : "border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500"
                }`}
              aria-invalid={!!errors.email}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password + toggle */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              autoComplete="current-password"
              {...register("password")}
              className={`w-full px-4 pr-12 py-3 rounded-lg border bg-white/80 focus:bg-white outline-none transition-all
                ${
                  errors.password
                    ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-500"
                    : "border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500"
                }`}
              aria-invalid={!!errors.password}
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-800 p-1"
              aria-pressed={showPassword}
              aria-label={showPassword ? "Sakrij lozinku" : "Prikaži lozinku"}
              title={showPassword ? "Sakrij lozinku" : "Prikaži lozinku"}
            >
              {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
            </button>
            {errors.password && (
              <p className="mt-1 text-sm text-red-600">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white py-3 rounded-lg font-semibold shadow-lg shadow-emerald-900/30 transition-all disabled:opacity-60"
          >
            {isSubmitting ? "Prijavljivanje…" : "Login"}
          </button>

          <p className="mt-4 text-center text-sm text-gray-600">
            Nemate račun?{" "}
            <Link to="/register" className="text-emerald-600 hover:underline">
              Registrujte se
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
