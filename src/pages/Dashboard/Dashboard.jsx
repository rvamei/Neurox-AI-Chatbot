import React from 'react';

const LogoIcon = () => (
  <svg className="w-6 h-6 text-white" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L3 7V17L12 22L21 17V7L12 2M12 6A4 4 0 0 1 16 10A4 4 0 0 1 12 14A4 4 0 0 1 8 10A4 4 0 0 1 12 6M12 8A2 2 0 0 0 10 10A2 2 0 0 0 12 12A2 2 0 0 0 14 10A2 2 0 0 0 12 8Z" fill="currentColor"/>
  </svg>
);

const SidebarToggleIcon = () => (
  <svg className="w-5 h-5 text-[#A3A3A3]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M9 3v18" />
  </svg>
);

const ChatIcon = () => (
  <svg className="w-4 h-4 shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);

const WorkspaceIcon = () => (
  <svg className="w-4 h-4" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
  </svg>
);

const HistoryIcon = () => (
  <svg className="w-4 h-4" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const FolderIcon = () => (
  <svg className="w-4 h-4" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
  </svg>
);

const ChevronDownIcon = () => (
  <svg className="w-3 h-3 text-[#A3A3A3]" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const ChevronUpIcon = () => (
  <svg className="w-3 h-3" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <polyline points="18 15 12 9 6 15" />
  </svg>
);

const ShareIcon = () => (
  <svg className="w-4 h-4 text-white" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13"/>
  </svg>
);

const OptionsIcon = () => (
  <svg className="w-4 h-4 text-white" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="5" r="2" />
    <circle cx="12" cy="12" r="2" />
    <circle cx="12" cy="19" r="2" />
  </svg>
);

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-[#090909] text-white font-sans antialiased overflow-hidden selection:bg-[#FF3B00]/30">
      
      {/* ================= SIDEBAR UTAMA (KIRI) ================= */}
      <aside className="w-[260px] bg-[#0D0D0D] border-r border-[#1F1F1F] flex flex-col justify-between shrink-0 select-none">
        <div className="p-4 flex flex-col flex-1 overflow-y-auto custom-scrollbar">
          
          {/* Header Sidebar: Logo & Toggle */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2.5 font-semibold text-[17px] tracking-tight">
              <LogoIcon />
              <span>Neurox</span>
            </div>
            <button className="p-1 hover:bg-[#1A1A1A] rounded-md transition-colors">
              <SidebarToggleIcon />
            </button>
          </div>

          {/* Navigasi Kategori (Features) */}
          <div className="space-y-1 mb-6">
            <span className="text-[10px] uppercase tracking-wider text-[#525252] font-bold px-3 block mb-2">Features</span>
            
            {/* Chat Aktif (Warna Oranye) */}
            <button className="w-full flex items-center gap-3 px-3 py-2 bg-[#FF3B00] text-white rounded-xl text-[13.5px] font-medium transition-transform active:scale-[0.98]">
              <ChatIcon />
              <span>Chat</span>
            </button>

            <button className="w-full flex items-center gap-3 px-3 py-2 text-[#A3A3A3] hover:text-white hover:bg-[#141414] rounded-xl text-[13.5px] font-medium transition-colors">
              <WorkspaceIcon />
              <span>My Workspace</span>
            </button>

            <button className="w-full flex items-center gap-3 px-3 py-2 text-[#A3A3A3] hover:text-white hover:bg-[#141414] rounded-xl text-[13.5px] font-medium transition-colors">
              <HistoryIcon />
              <span>History</span>
            </button>
          </div>

          {/* Kelompok Folder */}
          <div className="space-y-1 mb-6">
            <span className="text-[10px] uppercase tracking-wider text-[#525252] font-bold px-3 block mb-2">Folder</span>
            
            {/* Folder Terbuka (For Office) */}
            <div>
              <button className="w-full flex items-center justify-between px-3 py-1.5 text-[#FF3B00] text-[13.5px] font-medium">
                <div className="flex items-center gap-3">
                  <FolderIcon />
                  <span>For Office</span>
                </div>
                <ChevronUpIcon />
              </button>
              
              {/* Isian Sub-Folder */}
              <div className="pl-7 border-l border-dashed border-[#262626] ml-5 mt-1 space-y-2 text-[13px] text-[#A3A3A3]">
                <a href="#marketing" className="block hover:text-white transition-colors py-0.5">Marketing Agents</a>
                <a href="#dev" className="block hover:text-white transition-colors py-0.5">Dev Environment</a>
              </div>
            </div>

            {/* Folder Tertutup Lainnya */}
            {['For Project', 'For Research', 'For Personal'].map((folder, index) => (
              <button key={index} className="w-full flex items-center justify-between px-3 py-2 text-[#A3A3A3] hover:text-white text-[13.5px] font-medium pt-3">
                <div className="flex items-center gap-3">
                  <FolderIcon />
                  <span>{folder}</span>
                </div>
                <ChevronDownIcon />
              </button>
            ))}
          </div>

          {/* Riwayat Terbaru (Recent) */}
          <div className="space-y-2.5 mt-2">
            <span className="text-[10px] uppercase tracking-wider text-[#525252] font-bold px-3 block">Recent</span>
            {[
              'Refactor Python script for API...',
              'Generate Q4 sales forecast...',
              'Draft email for stakeholders...',
              'Summarize competitor report...'
            ].map((text, i) => (
              <a key={i} href="#recent" className="block px-3 text-[13px] text-[#A3A3A3] hover:text-white truncate transition-colors font-medium">
                {text}
              </a>
            ))}
          </div>
        </div>
      </aside>

      <main className="flex-1 bg-[#131212] m-3 ml-0 rounded-[24px] border border-[#1F1F1F] flex flex-col relative overflow-hidden">
        
        <div className="absolute top-0 right-0 w-[450px] h-[350px] bg-gradient-to-bl from-[#FF3B00]/10 to-transparent blur-[100px] pointer-events-none" />

        <header className="p-5 flex items-center justify-between z-10 select-none">
          <button className="flex items-center gap-2 bg-[#1A1A1A]/40 hover:bg-[#1A1A1A] border border-[#262626] px-3 py-1.5 rounded-xl text-[13.5px] font-medium transition-colors">
            <span>Neurox 1.0</span>
            <ChevronDownIcon />
          </button>

          <div className="flex items-center gap-2.5">
            <button className="w-9 h-9 bg-[#1A1A1A]/60 hover:bg-[#1A1A1A] border border-[#262626] flex items-center justify-center rounded-full transition-colors">
              <ShareIcon />
            </button>
            <button className="w-9 h-9 bg-[#1A1A1A]/60 hover:bg-[#1A1A1A] border border-[#262626] flex items-center justify-center rounded-full transition-colors">
              <OptionsIcon />
            </button>
            <div className="w-9 h-9 bg-white rounded-full border-2 border-[#262626] shadow-inner cursor-pointer" />
          </div>
        </header>

        <div className="flex-1 flex flex-col justify-center items-center px-6 max-w-[840px] w-full mx-auto z-10 -mt-10">

          <div className="w-[64px] h-[64px] bg-white rounded-[18px] flex items-center justify-center shadow-lg shadow-black/20 mb-5 transform hover:rotate-6 transition-transform duration-300">
            <svg className="w-8 h-8 text-[#FF3B00]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              <path d="M12 8v8M8 12h8" />
            </svg>
          </div>

          <h2 className="text-2xl md:text-[32px] font-semibold text-center tracking-tight text-white leading-tight">
            Welcome Back, Creator
          </h2>
          <p className="text-[#A3A3A3] text-center text-sm md:text-base mt-2 font-normal max-w-xl">
            Deploy autonomous agents or start a new task
          </p>

          <div className="w-full mt-10 bg-[#161515] border border-[#262626] rounded-[20px] p-4 focus-within:border-[#FF3B00]/50 transition-all shadow-xl shadow-black/30">
            <textarea 
              placeholder="Ask Anything..." 
              className="w-full bg-transparent outline-none resize-none text-[14.5px] placeholder-[#525252] text-white min-h-[50px] font-normal"
            />
            <div className="flex justify-between items-center mt-4 pt-2 border-t border-[#1F1F1F]">
              <button className="w-8 h-8 rounded-full border border-[#262626] flex items-center justify-center text-[#A3A3A3] hover:text-white hover:bg-[#1A1A1A] transition-colors">
                <span className="text-lg font-light text-center leading-none">+</span>
              </button>
              
              <div className="flex items-center gap-2">
                <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-black hover:bg-gray-200 transition-colors">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <rect x="4" y="9" width="3" height="6" rx="1" />
                    <rect x="10" y="5" width="3" height="14" rx="1" />
                    <rect x="16" y="7" width="3" height="10" rx="1" />
                  </svg>
                </button>

                <button className="w-8 h-8 rounded-full bg-[#FF3B00] flex items-center justify-center text-white hover:bg-[#E03400] transition-transform active:scale-95">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="12" y1="19" x2="12" y2="5" />
                    <polyline points="5 12 12 5 19 12" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full mt-8">
            
            <div className="bg-[#161515] border border-[#262626] rounded-[20px] p-5 hover:border-[#333333] transition-all cursor-pointer group">
              <div className="w-8 h-8 bg-[#FF3B00]/10 text-[#FF3B00] flex items-center justify-center rounded-lg mb-3 group-hover:scale-105 transition-transform">
                <ChatIcon />
              </div>
              <h4 className="text-[14.5px] font-semibold text-white">Contextual Memory</h4>
              <p className="text-[12.5px] text-[#737373] mt-1.5 leading-relaxed font-normal">
                Neurox remembers past interactions, allowing for continuous, context-aware conversations.
              </p>
            </div>

            <div className="bg-[#161515] border border-[#262626] rounded-[20px] p-5 hover:border-[#333333] transition-all cursor-pointer group">
              <div className="w-8 h-8 bg-[#FF3B00]/10 text-[#FF3B00] flex items-center justify-center rounded-lg mb-3 group-hover:scale-105 transition-transform">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M21 12H3M12 3v18" />
                </svg>
              </div>
              <h4 className="text-[14.5px] font-semibold text-white">Workflow Autopilot</h4>
              <p className="text-[12.5px] text-[#737373] mt-1.5 leading-relaxed font-normal">
                Connect external APIs and let Neurox handle complex multi-step sequences automatically.
              </p>
            </div>

            <div className="bg-[#161515] border border-[#262626] rounded-[20px] p-5 hover:border-[#333333] transition-all cursor-pointer group">
              <div className="w-8 h-8 bg-[#FF3B00]/10 text-[#FF3B00] flex items-center justify-center rounded-lg mb-3 group-hover:scale-105 transition-transform">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="20" x2="18" y2="10" />
                  <line x1="12" y1="20" x2="12" y2="4" />
                  <line x1="6" y1="20" x2="6" y2="14" />
                </svg>
              </div>
              <h4 className="text-[14.5px] font-semibold text-white">Deep Insight Analytics</h4>
              <p className="text-[12.5px] text-[#737373] mt-1.5 leading-relaxed font-normal">
                Visualize data trends, monitor token usage, and uncover hidden patterns instantly.
              </p>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}