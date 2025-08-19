import { useState } from "react";

export default function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ fullName, email, password });
  };
  return (
    <div className="min-h-screen w-screen flex items-center justify-center bg-gradient-to-br from-emerald-800 to-emerald-950">
      <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-8 w-full max-w-md border border-white/20">
        <h1 className="text-3xl font-bold text-center text-emerald-700 mb-8">
          Register
        </h1>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <input
              type="text"
              placeholder="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white/80 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
            />
          </div>
          <div>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white/80 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
            />
          </div>
          <div>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white/80 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white py-3 rounded-lg font-semibold shadow-lg shadow-emerald-900/30 transition-all"
          >
            Kreiraj račun
          </button>
          <p className="mt-4 text-center text-sm text-gray-600">
            Već imate račun?{" "}
            <a href="/login" className="text-emerald-600 hover:underline">
              Prijavite se
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
