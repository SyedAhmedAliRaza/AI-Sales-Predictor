"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignUp() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      if (res.ok) {
        router.push("/login?registered=true");
      } else {
        const data = await res.json();
        setError(data.message || "Registration failed");
      }
    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-secondary/10 via-background to-background pointer-events-none"></div>
      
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
          <h2 className="text-3xl font-bold font-sans text-on-background">Create Account</h2>
          <p className="text-on-surface-variant text-sm mt-1">Start optimizing your sales today</p>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {error && <div className="p-3 bg-red-500/10 border border-red-500/50 rounded-lg text-red-500 text-sm">{error}</div>}
          <div>
            <label className="font-label-caps text-on-surface-variant block mb-4">Full Name</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              required 
              className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-secondary transition-colors" 
              placeholder="John Doe" 
            />
          </div>
          <div>
            <label className="font-label-caps text-on-surface-variant block mb-4">Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
              className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-secondary transition-colors" 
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
              className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-secondary transition-colors" 
              placeholder="••••••••" 
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-gradient-to-r from-secondary to-primary text-black font-bold py-4 rounded-lg hover:opacity-90 transition-opacity mt-6 shadow-[0_0_20px_rgba(192,38,211,0.3)] disabled:opacity-50"
          >
            {loading ? "Creating..." : "Sign Up"}
          </button>
        </form>

        <p className="text-center text-sm text-on-surface-variant mt-8">
          Already have an account? <Link href="/login" className="text-secondary hover:underline">Log In</Link>
        </p>
      </motion.div>
    </div>
  );
}
