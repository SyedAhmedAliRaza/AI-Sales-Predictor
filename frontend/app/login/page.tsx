"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });

    if (res?.error) {
      setError(res.error);
      setLoading(false);
    } else {
      router.push("/dashboard");
      router.refresh();
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-12 rounded-3xl w-full max-w-md relative z-10"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 flex items-center justify-center mb-4">
            <img
              alt="Logo"
              className="w-full h-full object-contain"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuApnCI6b0deZGLcnPc8J0S-dVLZCev6IKSbxsYOlSzJGRyrAtB_eEhGq4BHBKi5dcCaX1EnC5cPazNcTJ0_ECq5UytCmBLBWFYQ_SWE4Tonh3e4YnXdeKCh4J_5V4IafnhMBbl1A6HMENW4EZIm-GQFMSErih-nYZ1UJkMgB1Xn042gOb0O3xNQptWoIWxKujCU4uXurSDMkag5yUT9s_1xvgoJxVx-yUzoiaHRpEcT9PXRXjpRgoNTzw"
            />
          </div>
          <h2 className="text-3xl font-bold font-sans text-on-background">Welcome Back</h2>
          <p className="text-on-surface-variant text-sm mt-1">Log in to AI Sales Predictor</p>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {error && <div className="p-3 bg-red-500/10 border border-red-500/50 rounded-lg text-red-500 text-sm">{error}</div>}
          <div>
            <label className="font-label-caps text-on-surface-variant block mb-4">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary transition-colors"
              placeholder="you@company.com"
            />
          </div>
          <div>
            <label className="font-label-caps text-on-surface-variant block mb-4">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary transition-colors"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-primary to-secondary text-black font-bold py-4 rounded-lg hover:opacity-90 transition-opacity mt-6 shadow-[0_0_20px_rgba(34,211,238,0.3)] disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Log In"}
          </button>
        </form>

        <p className="text-center text-sm text-on-surface-variant mt-8">
          Don't have an account? <Link href="/signup" className="text-primary hover:underline">Sign Up</Link>
        </p>
      </motion.div>
    </div>
  );
}
