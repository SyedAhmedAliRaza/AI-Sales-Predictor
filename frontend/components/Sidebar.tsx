"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Sidebar({ isOpen = true }: { isOpen?: boolean }) {
  const pathname = usePathname();

  const links = [
    { 
      name: "Dashboard", 
      path: "/dashboard", 
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg> 
    },
    { 
      name: "Diagnostics & Data", 
      path: "/analysis", 
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5h-0c-1.4 0-2.5-1.1-2.5-2.5V2"></path><path d="M8.5 2h7"></path><path d="M14.5 16h-5"></path></svg> 
    },
  ];

  return (
    <motion.aside 
      initial={false}
      animate={{ x: isOpen ? 0 : "-100%", opacity: isOpen ? 1 : 0 }}
      className="fixed left-0 top-0 h-full w-72 glass-panel border-y-0 border-l-0 z-50 flex flex-col py-8 transition-transform duration-300"
    >
      <div className="px-8 mb-16 flex items-center gap-4 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => window.location.href='/'}>
        <img
          alt="Logo"
          className="h-8 w-auto object-contain"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuApnCI6b0deZGLcnPc8J0S-dVLZCev6IKSbxsYOlSzJGRyrAtB_eEhGq4BHBKi5dcCaX1EnC5cPazNcTJ0_ECq5UytCmBLBWFYQ_SWE4Tonh3e4YnXdeKCh4J_5V4IafnhMBbl1A6HMENW4EZIm-GQFMSErih-nYZ1UJkMgB1Xn042gOb0O3xNQptWoIWxKujCU4uXurSDMkag5yUT9s_1xvgoJxVx-yUzoiaHRpEcT9PXRXjpRgoNTzw"
        />
        <span className="text-xl text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary font-bold tracking-tight">
          AI Sales Predictor
        </span>
      </div>
      <nav className="flex-1 px-4 space-y-2">
        {links.map((link) => {
          const isActive = pathname === link.path;
          return (
            <Link
              key={link.name}
              href={link.path}
              className="relative block"
            >
              {isActive && (
                <motion.div 
                  layoutId="sidebar-active-indicator"
                  className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent border-l-2 border-primary rounded-r-lg"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <div className={cn(
                "relative flex items-center px-6 py-4 rounded-lg transition-all duration-300 group overflow-hidden",
                isActive 
                  ? "text-primary font-medium" 
                  : "text-on-surface-variant hover:text-on-background hover:bg-white/5"
              )}>
                <span className={cn(
                  "mr-4 text-[20px] transition-transform duration-300 group-hover:scale-110",
                  isActive ? "text-primary drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]" : ""
                )}>
                  {link.icon}
                </span>
                <span className="font-body-md z-10">{link.name}</span>
              </div>
            </Link>
          );
        })}
      </nav>

    </motion.aside>
  );
}
