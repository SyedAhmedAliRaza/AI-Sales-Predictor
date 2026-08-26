"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <>
      <header className="fixed top-0 w-full z-50 glass-panel border-t-0 border-l-0 border-r-0">
        <div className="h-20 max-w-[1440px] mx-auto px-6 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-4"
          >
            <img
              alt="Logo"
              className="h-8 w-auto object-contain"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuApnCI6b0deZGLcnPc8J0S-dVLZCev6IKSbxsYOlSzJGRyrAtB_eEhGq4BHBKi5dcCaX1EnC5cPazNcTJ0_ECq5UytCmBLBWFYQ_SWE4Tonh3e4YnXdeKCh4J_5V4IafnhMBbl1A6HMENW4EZIm-GQFMSErih-nYZ1UJkMgB1Xn042gOb0O3xNQptWoIWxKujCU4uXurSDMkag5yUT9s_1xvgoJxVx-yUzoiaHRpEcT9PXRXjpRgoNTzw"
            />
            <span className="text-xl text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary font-bold tracking-tight">
              AI Sales Predictor
            </span>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center gap-6"
          >
            <Link className="font-label-caps text-on-surface-variant hover:text-white transition-colors" href="/login">
              Login
            </Link>
            <Link className="font-label-caps text-on-surface-variant hover:text-white transition-colors" href="/signup">
              Sign Up
            </Link>
          </motion.div>
        </div>
      </header>

      <main className="w-full pt-20 bg-background relative overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-primary/20 rounded-full blur-[150px] pointer-events-none"></div>
        <div className="absolute top-[20%] right-[-10%] w-[30vw] h-[30vw] bg-secondary/20 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="flex flex-col w-full font-body-md text-on-surface">
          <section className="relative w-full min-h-[90vh] flex flex-col justify-center items-center">
            
            <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 flex flex-col items-center gap-8 text-center pt-12 mt-8">
              
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-2 glass-panel rounded-full shadow-lg"
              >
                <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-pulse"></span>
                <span className="font-label-caps text-on-surface">V2.0 REGRESSION ENGINE ACTIVE</span>
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-6xl md:text-8xl font-bold font-sans text-on-background leading-tight max-w-5xl"
              >
                Stop Guessing. <br className="hidden md:block"/>
                <span className="text-gradient">Start Predicting.</span>
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-xl md:text-2xl font-sans text-on-surface-variant max-w-2xl"
              >
                Leverage advanced Polynomial Regression models to forecast sales, identify diminishing returns, and optimize your multi-channel marketing spend with surgical precision.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-center gap-4 mt-6"
              >
                <Link href="/dashboard">
                  <button className="bg-primary text-black font-label-caps px-12 py-6 rounded-full shadow-[0_0_30px_rgba(34,211,238,0.4)] hover:shadow-[0_0_40px_rgba(34,211,238,0.6)] hover:scale-105 transition-all">
                    ENTER DASHBOARD
                  </button>
                </Link>
              </motion.div>

            </div>
          </section>

          <section className="w-full py-16 relative z-10">
            <div className="max-w-[1440px] mx-auto px-6">
              <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
                <h2 className="text-4xl font-bold font-sans text-on-background mb-4">Forecast with Mathematical Certainty</h2>
                <p className="text-lg font-sans text-on-surface-variant">Our engine identifies non-linear relationships in your historical data, providing actionable insights that basic linear models miss.</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    title: "ROI Optimization",
                    desc: "Simulate different budget scenarios to find the exact point of maximum return on investment.",
                    icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>,
                    delay: 0.1
                  },
                  {
                    title: "Diminishing Returns",
                    desc: "Automatically flag channels where additional spend yields exponentially lower results.",
                    icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>,
                    delay: 0.2
                  },
                  {
                    title: "Multi-Channel Allocation",
                    desc: "Distribute budget dynamically across Search, Social, and Display based on predictive elasticity.",
                    icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="18" r="3"></circle><circle cx="6" cy="6" r="3"></circle><circle cx="18" cy="6" r="3"></circle><path d="M18 9v6"></path><path d="M9 18l6-6"></path><path d="M9 6l6 6"></path></svg>,
                    delay: 0.3
                  }
                ].map((feature, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: feature.delay }}
                    className="glass-panel p-8 rounded-2xl flex flex-col items-start hover:-translate-y-2 transition-transform duration-300"
                  >
                    <div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-secondary/20 border border-white/10 rounded-xl flex items-center justify-center mb-6 text-primary">
                      {feature.icon}
                    </div>
                    <h3 className="text-2xl font-bold font-sans text-on-surface mb-2">{feature.title}</h3>
                    <p className="text-base font-sans text-on-surface-variant">{feature.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section className="w-full py-16 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="max-w-[800px] mx-auto px-6 relative z-10"
            >
              <div className="glass-panel p-12 rounded-3xl text-center border-primary/20 shadow-[0_0_50px_rgba(34,211,238,0.1)] flex flex-col items-center">
                <div className="text-secondary mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path></svg>
                </div>
                <h2 className="text-5xl font-bold font-sans text-on-background mb-4">Ready to Predict Your Success?</h2>
                <p className="text-lg font-sans text-on-surface-variant mb-8 max-w-lg mx-auto">
                  Join hundreds of data-driven teams using AI Sales Predictor to maximize ROI and eliminate wasted spend.
                </p>
                
                <Link href="/dashboard">
                  <button className="relative group overflow-hidden bg-primary/10 text-primary font-label-caps px-8 py-4 rounded-full border border-primary/30 transition-all hover:bg-primary/20 hover:scale-105 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] mt-4">
                    <span className="relative z-10">Get Started</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                  </button>
                </Link>
              </div>
            </motion.div>
          </section>
        </div>
      </main>

      <footer className="w-full glass-panel border-b-0 border-l-0 border-r-0 py-8 relative z-10">
        <div className="max-w-[1440px] mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 opacity-60">
            <img
              alt="Logo"
              className="h-5 w-auto object-contain grayscale opacity-80"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuApnCI6b0deZGLcnPc8J0S-dVLZCev6IKSbxsYOlSzJGRyrAtB_eEhGq4BHBKi5dcCaX1EnC5cPazNcTJ0_ECq5UytCmBLBWFYQ_SWE4Tonh3e4YnXdeKCh4J_5V4IafnhMBbl1A6HMENW4EZIm-GQFMSErih-nYZ1UJkMgB1Xn042gOb0O3xNQptWoIWxKujCU4uXurSDMkag5yUT9s_1xvgoJxVx-yUzoiaHRpEcT9PXRXjpRgoNTzw"
            />
            <span className="font-label-caps tracking-widest text-[10px]">AI SALES PREDICTOR © 2026</span>
          </div>
          <div className="flex gap-6 font-label-caps text-[10px] opacity-60">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms</span>
          </div>
        </div>
      </footer>
    </>
  );
}
