
import React from 'react';

interface NavbarProps {
  currentView: string;
  onViewChange: (view: 'client' | 'admin' | 'supervisor' | 'tracking') => void;
  isMobilePreview: boolean;
  onTogglePreview: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, onViewChange, isMobilePreview, onTogglePreview }) => {
  return (
    <nav className="sticky top-4 z-50 px-4 mb-4">
      <div className="container mx-auto max-w-6xl glass-morphism rounded-[2rem] px-6 py-3 flex flex-col md:flex-row justify-between items-center gap-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => onViewChange('client')}
        >
          <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-200 group-hover:scale-110 transition-transform">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
            </svg>
          </div>
          <div>
            <h1 className="font-extrabold text-slate-900 tracking-tight leading-none">KAMAT <span className="text-blue-600">LOGISTICS</span></h1>
            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">Premium Relocation</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {/* Main Client Navigation */}
          <div className="flex bg-slate-100/50 p-1 rounded-2xl border border-slate-200/50">
            <button 
              onClick={() => onViewChange('client')}
              className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${currentView === 'client' ? 'bg-white text-blue-600 shadow-md ring-1 ring-slate-100' : 'text-slate-500 hover:text-slate-800'}`}
            >
              Book Now
            </button>
            <button 
              onClick={() => onViewChange('tracking')}
              className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${currentView === 'tracking' ? 'bg-white text-blue-600 shadow-md ring-1 ring-slate-100' : 'text-slate-500 hover:text-slate-800'}`}
            >
              Track Move
            </button>
          </div>
          
          <div className="h-6 w-px bg-slate-200 mx-2 hidden md:block"></div>
          
          <button 
            onClick={onTogglePreview}
            className={`hidden sm:flex px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all items-center gap-2 border ${
              isMobilePreview 
                ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-100' 
                : 'bg-white text-slate-400 border-slate-200 hover:border-blue-400 hover:text-blue-600'
            }`}
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
            {isMobilePreview ? 'Desktop' : 'Mobile View'}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
