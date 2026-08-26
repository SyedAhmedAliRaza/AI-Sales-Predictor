"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import Papa from "papaparse";

export default function Analysis() {
  const [diagnostics, setDiagnostics] = useState<any>(null);
  const [curveData, setCurveData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const fetchDiagnostics = async () => {
    try {
      setLoading(true);
      const [diagRes, curveRes] = await Promise.all([
        fetch("/api/diagnostics"),
        fetch("/api/curve")
      ]);
      const diagData = await diagRes.json();
      const curveData = await curveRes.json();
      setDiagnostics(diagData);
      setCurveData(curveData.curve || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDiagnostics();
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      setError("");
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/train", {
        method: "POST",
        body: formData
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to train model");
      }

      await fetchDiagnostics();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="flex flex-col w-full min-h-screen pt-8 mt-20">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-4xl font-bold font-sans text-on-background mb-4">Model Diagnostics</h1>
          <p className="text-on-surface-variant">Statistical analysis and dataset ingestion</p>
        </div>
      </div>

      <div className="flex flex-col gap-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 flex flex-col gap-8">
          <div className="glass-panel p-8 rounded-3xl flex flex-col h-[400px]">
            <h3 className="font-label-caps text-on-surface-variant mb-4">Sales Response Curve (Balanced Allocation)</h3>
            <div className="flex-1 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={curveData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorSalesROI" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#c026d3" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#c026d3" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="budget" stroke="#94a3b8" tickFormatter={(val) => `$${Number(val).toFixed(2)}k`} tick={{ fontSize: 10 }} />
                  <YAxis stroke="#94a3b8" tickFormatter={(val) => `${Number(val).toFixed(2)}k`} tick={{ fontSize: 10 }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#c026d3', borderRadius: '8px' }}
                    itemStyle={{ color: '#c026d3' }}
                    labelFormatter={(label) => `Budget: $${Number(label).toFixed(2)}k`}
                    formatter={(value) => [`${Number(value).toFixed(2)}k`, 'Predicted Sales']}
                  />
                  <Area type="monotone" dataKey="sales" stroke="#c026d3" fillOpacity={1} fill="url(#colorSalesROI)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-8">
          <div className="glass-panel p-8 rounded-3xl">
            <h3 className="font-label-caps text-on-surface-variant mb-8">Custom Dataset Ingestion</h3>
            <div className="border-2 border-dashed border-white/20 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:border-primary/50 hover:bg-primary/5 transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-on-surface-variant mb-4"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
              <h4 className="text-lg font-bold text-white mb-2">Upload CSV Dataset</h4>
              <p className="text-sm text-on-surface-variant mb-6">Requires columns: TV, Radio, Newspaper, Sales</p>

              <input
                type="file"
                accept=".csv"
                id="csv-upload"
                className="hidden"
                onChange={handleFileUpload}
                disabled={uploading}
              />
              <label
                htmlFor="csv-upload"
                className={`bg-primary/20 text-primary px-8 py-4 rounded-full font-bold cursor-pointer hover:bg-primary/30 transition-colors ${uploading ? 'opacity-50 pointer-events-none' : ''}`}
              >
                {uploading ? "TRAINING MODEL..." : "SELECT FILE"}
              </label>
            </div>
            {error && <div className="mt-4 text-red-400 text-sm bg-red-400/10 p-2 rounded-lg">{error}</div>}
          </div>
        </div>
      </div>

      <div className="flex justify-center w-full mt-4">
        <div className="glass-panel p-8 rounded-3xl w-full max-w-2xl">
          <h3 className="font-label-caps text-on-surface-variant mb-8 text-center">Feature Elasticity</h3>
          <p className="text-sm text-on-surface-variant mb-6 text-center">Average marginal contribution evaluated at the dataset mean.</p>
          {diagnostics?.elasticity && (
            <div className="flex flex-col gap-6">
                {[
                  { name: "TV", val: diagnostics.elasticity.TV, color: "primary" },
                  { name: "Radio", val: diagnostics.elasticity.Radio, color: "secondary" },
                  { name: "Newspaper", val: diagnostics.elasticity.Newspaper, color: "blue-500" },
                ].map((feat, i) => (
                  <div key={i} className="flex flex-col gap-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-white font-bold">{feat.name}</span>
                      <span className="font-mono text-green-400">+{feat.val.toFixed(4)}</span>
                    </div>
                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className={`h-full bg-${feat.color}`} style={{ width: `${Math.min(100, Math.max(0, feat.val * 500))}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
