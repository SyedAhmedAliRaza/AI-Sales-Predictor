"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useSession, signOut } from "next-auth/react";

export default function Header({ sidebarOpen = true, toggleSidebar }: { sidebarOpen?: boolean, toggleSidebar?: () => void }) {
  const { data: session } = useSession();
  const [showMenu, setShowMenu] = useState(false);
  return (
    <motion.header 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`fixed top-0 right-0 h-20 glass-panel border-l-0 border-t-0 border-r-0 z-40 flex items-center justify-between px-8 gap-8 transition-all duration-300 ${sidebarOpen ? 'left-72' : 'left-0'}`}
    >
      <div className="flex items-center">
        {toggleSidebar && (
          <button onClick={toggleSidebar} className="text-on-surface hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          </button>
        )}
      </div>

      <div className="flex items-center gap-4 relative group cursor-pointer">
        <div className="text-right">
          <p className="font-body-md text-on-background font-medium">
            {session?.user?.name || "User"}
          </p>
        </div>
        <div className="relative">
          <div 
            className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-secondary p-[2px]"
            onClick={() => setShowMenu(!showMenu)}
          >
            <div className="w-full h-full rounded-full border-2 border-surface bg-background flex items-center justify-center text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
            </div>
          </div>
          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-surface rounded-full shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>
          
          {showMenu && (
            <div className="absolute top-14 right-0 bg-surface border border-white/10 rounded-xl shadow-xl py-2 w-32 z-50">
              <button 
                onClick={() => signOut({ callbackUrl: '/' })} 
                className="w-full text-left px-4 py-2 hover:bg-white/5 text-sm text-red-400 font-medium transition-colors"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.header>
  );
}
