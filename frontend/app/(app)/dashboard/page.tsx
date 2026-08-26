"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

export default function Dashboard() {
  const [mode, setMode] = useState<"manual" | "auto">("manual");

  const [tv, setTv] = useState(150);
  const [radio, setRadio] = useState(50);
  const [news, setNews] = useState(50);

  const [targetBudget, setTargetBudget] = useState(250);

  const [predictedSales, setPredictedSales] = useState(0);
  const [marginalReturns, setMarginalReturns] = useState({ tv: 0, radio: 0, newspaper: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const manualTotal = tv + radio + news;
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const fetchManualPrediction = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tv, radio, newspaper: news }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Prediction failed");

      setPredictedSales(data.predicted_sales);
      setMarginalReturns(data.marginal_returns);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleOptimize = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await fetch("/api/optimize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ total_budget: targetBudget }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Optimization failed");

      setTv(data.allocation.tv);
      setRadio(data.allocation.radio);
      setNews(data.allocation.newspaper);

      setMode("manual");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (mode === "manual") {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        fetchManualPrediction();
      }, 500);
    }
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [tv, radio, news, mode]);

  const pieData = [
    { name: "TV", value: tv, color: "#22d3ee" },
    { name: "Radio", value: radio, color: "#c026d3" },
    { name: "Newspaper", value: news, color: "#3b82f6" }
  ];

  const isTvSaturated = marginalReturns.tv < 0.01 && tv > 50;

  return (
    <div className="flex flex-col w-full min-h-screen pt-8 mt-20">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-4xl font-bold font-sans text-on-background mb-4">Budget Dashboard</h1>
          <p className="text-on-surface-variant">Multivariable Polynomial Regression Engine</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

        <div className="lg:col-span-5 flex flex-col gap-8">
          <div className="glass-panel p-12 rounded-3xl relative overflow-hidden">
            <div className="flex gap-4 border-b border-white/10 pb-4 mb-8">
              <button
                onClick={() => setMode("manual")}
                className={`font-label-caps pb-2 ml-8 border-b-2 transition-colors ${mode === "manual" ? "border-primary text-primary" : "border-transparent text-on-surface-variant"}`}
              >
                Manual Simulation
              </button>
              <button
                onClick={() => setMode("auto")}
                className={`font-label-caps pb-2 ml-8 border-b-2 transition-colors ${mode === "auto" ? "border-secondary text-secondary" : "border-transparent text-on-surface-variant"}`}
              >
                Auto-Optimize
              </button>
            </div>

            <AnimatePresence mode="wait">
              {mode === "manual" ? (
                <motion.div
                  key="manual"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <SliderGroup icon="tv" label="TV Advertising" val={tv} setVal={setTv} max={500} colorClass="bg-primary" borderClass="border-primary" textClass="text-primary" glowClass="shadow-[0_0_10px_var(--color-primary-glow)]" />
                  <SliderGroup icon="radio" label="Radio" val={radio} setVal={setRadio} max={200} colorClass="bg-secondary" borderClass="border-secondary" textClass="text-secondary" glowClass="shadow-[0_0_10px_var(--color-secondary-glow)]" />
                  <SliderGroup icon="newspaper" label="Newspaper" val={news} setVal={setNews} max={200} colorClass="bg-blue-500" borderClass="border-blue-500" textClass="text-blue-500" glowClass="shadow-[0_0_10px_rgba(59,130,246,0.5)]" />

                  <div className="pt-8 border-t border-white/10 flex items-center justify-between">
                    <span className="font-label-caps text-on-surface-variant text-[14px]">Total Spend</span>
                    <span className="text-3xl font-bold font-mono text-white">${manualTotal.toFixed(1)}k</span>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="auto"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex flex-col gap-8"
                >
                  <div>
                    <label className="font-label-caps text-on-surface-variant block mb-2">Target Total Budget ($k)</label>
                    <input
                      type="number"
                      value={targetBudget}
                      onChange={(e) => setTargetBudget(Number(e.target.value))}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-8 py-6 text-4xl font-mono text-white focus:outline-none focus:border-secondary transition-colors text-center"
                    />
                  </div>
                  <button
                    onClick={handleOptimize}
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-secondary to-primary text-black font-bold py-6 rounded-xl hover:opacity-90 transition-opacity shadow-[0_0_20px_rgba(192,38,211,0.3)] disabled:opacity-50"
                  >
                    {loading ? "COMPUTING SLSQP..." : "OPTIMIZE ALLOCATION"}
                  </button>
                  <p className="text-sm text-on-surface-variant text-center">
                    Uses Sequential Least Squares Programming to solve for exact maximal sales.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-8">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-panel p-8 rounded-3xl relative overflow-hidden flex flex-col justify-center min-h-[200px]">
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/20 rounded-full blur-[50px] pointer-events-none"></div>
              <span className="font-label-caps text-primary tracking-widest block mb-2">Projected Sales</span>
              <div className="text-6xl font-bold font-sans flex items-baseline gap-1">
                <span className={`text-white transition-opacity ${loading ? "opacity-30" : "opacity-100"}`}>
                  {predictedSales.toFixed(1)}
                </span>
                <span className="text-3xl text-primary/80">k units</span>
              </div>
              {error && <div className="text-red-400 text-sm mt-2">{error}</div>}
            </div>

            <div className="glass-panel p-8 rounded-3xl relative flex flex-col justify-center min-h-[200px]">
              <span className="font-label-caps text-on-surface-variant tracking-widest block mb-2">System Status</span>
              {isTvSaturated ? (
                <div className="flex items-center gap-4 text-red-400">
                  <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><path d="M12 9v4"></path><path d="M12 17h.01"></path></svg>
                  <div>
                    <h4 className="font-bold">TV Saturated</h4>
                    <p className="text-sm opacity-80">Marginal return is near zero.</p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-4 text-green-400">
                  <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                  <div>
                    <h4 className="font-bold">Optimal Efficiency</h4>
                    <p className="text-sm opacity-80">No channels currently saturated.</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-1">
            <div className="glass-panel p-8 rounded-3xl flex flex-col">
              <h3 className="font-label-caps text-on-surface-variant mb-4">Budget Allocation</h3>
              <div className="flex-1 min-h-[250px] relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={pieData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value" stroke="none">
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }}
                      itemStyle={{ color: '#fff' }}
                      formatter={(value: any) => [`$${Number(value).toFixed(1)}k`, 'Budget']}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-2xl font-bold text-white">${manualTotal.toFixed(0)}k</span>
                </div>
              </div>
            </div>

            <div className="glass-panel p-8 rounded-3xl flex flex-col">
              <h3 className="font-label-caps text-on-surface-variant mb-8">Marginal Returns</h3>
              <div className="flex-1 flex flex-col justify-center gap-6">
                {[
                  { name: "TV", val: marginalReturns.tv, bgClass: "bg-primary" },
                  { name: "Radio", val: marginalReturns.radio, bgClass: "bg-secondary" },
                  { name: "News", val: marginalReturns.newspaper, bgClass: "bg-blue-500" }
                ].map((m, i) => (
                  <div key={i} className="flex justify-between items-center">
                    <span className="font-sans font-bold text-white flex items-center gap-2">
                      <span className={`w-3 h-3 rounded-full ${m.bgClass}`}></span>
                      {m.name}
                    </span>
                    <span className={`font-mono ${m.val < 0.01 ? "text-red-400" : "text-green-400"}`}>
                      +{m.val.toFixed(3)} units/$
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

const SliderGroup = ({ icon, label, val, setVal, max, colorClass, borderClass, textClass, glowClass }: any) => (
  <div className="relative group p-4 rounded-2xl hover:bg-white/5 transition-colors">
    <div className="flex justify-between items-end mb-4">
      <span className="font-label-caps text-on-surface flex items-center gap-2">
        <span className={`${textClass}`}>
          {icon === 'tv' && <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="15" rx="2" ry="2"></rect><polyline points="17 2 12 7 7 2"></polyline></svg>}
          {icon === 'radio' && <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="2"></circle><path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"></path></svg>}
          {icon === 'newspaper' && <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"></path><path d="M18 14h-8"></path><path d="M15 18h-5"></path><path d="M10 6h8v4h-8V6Z"></path></svg>}
        </span>
        {label}
      </span>
      <span className="font-mono font-bold text-lg text-white">${val.toFixed(1)}k</span>
    </div>
    <div className="relative w-full h-[6px] bg-white/10 rounded-full overflow-visible">
      <motion.div
        className={`absolute top-0 left-0 h-full ${colorClass} rounded-full ${glowClass}`}
        animate={{ width: `${(val / max) * 100}%` }}
        transition={{ type: "spring", bounce: 0, duration: 0.2 }}
      ></motion.div>
      <input
        className="absolute top-[-8px] left-0 w-full h-[22px] opacity-0 cursor-pointer z-20"
        max={max}
        min="0"
        step="0.1"
        type="range"
        value={val}
        onChange={(e) => setVal(parseFloat(e.target.value))}
      />
      <motion.div
        className={`absolute top-[-6px] h-[18px] w-[18px] bg-white border-[3px] ${borderClass} rounded-full ${glowClass} pointer-events-none z-10`}
        animate={{ left: `calc(${(val / max) * 100}% - 9px)` }}
        transition={{ type: "spring", bounce: 0, duration: 0.2 }}
      ></motion.div>
    </div>
  </div>
);
