import React from 'react';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Yuqori qism - Header */}
      <header className="bg-white/70 backdrop-blur-xl border-b border-gray-200/60 sticky top-0 z-50 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.04)]">
        <div className="max-w-400 mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo va Sarlavha */}
            <div className="flex items-center space-x-4">
              <div className="relative group">
                <div className="absolute -inset-1 bg-linear-to-r from-blue-600 to-cyan-500 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-300"></div>
                <div className="relative w-11 h-11 bg-white border border-blue-100 rounded-xl flex items-center justify-center shadow-sm">
                  <svg
                    className="w-6 h-6 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                </div>
              </div>
              
              <div className="flex flex-col">
                <h1 className="text-lg font-extrabold text-gray-900 tracking-tight leading-none">
                  Core<span className="text-blue-600 underline decoration-blue-200 decoration-4 underline-offset-4">Users</span>
                </h1>
                <span className="text-[11px] font-medium text-gray-400 uppercase tracking-widest mt-1">
                  Management System
                </span>
              </div>
            </div>

            {/* O'ng tomon - Status va Profil */}
            <div className="flex items-center space-x-6">
              <div className="hidden sm:flex items-center px-3 py-1 bg-emerald-50/50 border border-emerald-100 rounded-full group">
                <div className="relative flex items-center justify-center mr-2">
                  <div className="absolute w-2 h-2 bg-emerald-400 rounded-full animate-ping opacity-75"></div>
                  <div className="relative w-2 h-2 bg-emerald-500 rounded-full"></div>
                </div>
                <span className="text-[11px] font-bold text-emerald-600 uppercase tracking-wide">
                  Live System
                </span>
              </div>
              
              <div className="h-8 w-px bg-gray-200 hidden sm:block"></div>
              
              <div className="flex items-center space-x-3 cursor-pointer group">
                <div className="text-right hidden md:block">
                  <p className="text-sm font-semibold text-gray-800 group-hover:text-blue-600 transition-colors leading-none">Admin User</p>
                  <p className="text-[10px] text-gray-400 mt-1">System Controller</p>
                </div>
                <div className="w-9 h-9 bg-gray-100 rounded-full border-2 border-white shadow-sm overflow-hidden ring-1 ring-gray-200">
                  <img src="https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff" alt="Profile" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Asosiy Content */}
      <main className="max-w-400 mx-auto px-6 py-8">
        <div className="transition-all duration-500 ease-in-out">
          {children}
        </div>
      </main>

      {/* Footer (Minimalist) */}
      <footer className="max-w-400 mx-auto px-6 py-8 border-t border-gray-100 mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center text-[13px] text-gray-400 font-medium">
          <p>© 2026 UsersDashboard. Built for efficiency. (and by rahmonqul)</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-blue-600 transition-colors">Documentation</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Support</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
};