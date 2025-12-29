
import React, { useState, useEffect } from 'react';
import { ShiftingType, Booking, BookingStatus, RelocationItem, Supervisor } from './types';
import { TIME_SLOTS, TOKEN_AMOUNT } from './constants';
import { generateBookingId, computeQuote } from './utils/calculations';
import BookingWizard from './components/BookingWizard';
import AdminPanel from './components/AdminPanel';
import SupervisorPanel from './components/SupervisorPanel';
import TrackingPortal from './components/TrackingPortal';
import Navbar from './components/Navbar';
import AIAssistant from './components/AIAssistant';

const App: React.FC = () => {
  const [view, setView] = useState<'client' | 'admin' | 'supervisor' | 'tracking'>('client');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [supervisors, setSupervisors] = useState<Supervisor[]>([]);
  const [isMobilePreview, setIsMobilePreview] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  // Load data from LocalStorage (Alternative to PHP API)
  useEffect(() => {
    const loadData = () => {
      setIsLoading(true);
      try {
        const savedBookings = localStorage.getItem('kl_bookings');
        const savedSupervisors = localStorage.getItem('kl_supervisors');
        
        if (savedBookings) setBookings(JSON.parse(savedBookings));
        if (savedSupervisors) setSupervisors(JSON.parse(savedSupervisors));
      } catch (e) {
        console.error('Failed to load local data:', e);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  const saveBookings = (newBookings: Booking[]) => {
    setBookings(newBookings);
    localStorage.setItem('kl_bookings', JSON.stringify(newBookings));
  };

  const saveSupervisors = (newSupervisors: Supervisor[]) => {
    setSupervisors(newSupervisors);
    localStorage.setItem('kl_supervisors', JSON.stringify(newSupervisors));
  };

  const handleAddBooking = (booking: Booking) => {
    saveBookings([...bookings, booking]);
  };

  const handleUpdateBooking = (id: string, updated: Partial<Booking>) => {
    const newBookings = bookings.map(b => b.id === id ? { ...b, ...updated } : b);
    saveBookings(newBookings);
  };

  const handleDeleteBooking = (id: string) => {
    if (window.confirm("Delete this booking permanently?")) {
      saveBookings(bookings.filter(b => b.id !== id));
    }
  };

  const handleViewChange = (newView: 'client' | 'admin' | 'supervisor' | 'tracking') => {
    setView(newView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderContent = () => {
    if (isLoading) return (
      <div className="flex flex-col items-center justify-center py-20 min-h-[400px]">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Initializing System...</p>
      </div>
    );

    switch (view) {
      case 'client': return <BookingWizard onComplete={handleAddBooking} />;
      case 'admin': return (
        <AdminPanel 
          bookings={bookings} 
          supervisors={supervisors}
          onUpdate={handleUpdateBooking}
          onDelete={handleDeleteBooking}
          onAddSupervisor={(s) => saveSupervisors([...supervisors, s])}
        />
      );
      case 'supervisor': return (
        <SupervisorPanel 
          bookings={bookings}
          onUpdateStatus={(id, status, notes) => handleUpdateBooking(id, { status, supervisorNotes: notes })}
        />
      );
      case 'tracking': return <TrackingPortal bookings={bookings} />;
      default: return null;
    }
  };

  return (
    <div className={`min-h-screen flex flex-col transition-all duration-500 ${isMobilePreview ? 'bg-slate-900' : 'bg-slate-50'}`}>
      <Navbar 
        currentView={view} 
        onViewChange={handleViewChange} 
        isMobilePreview={isMobilePreview}
        onTogglePreview={() => setIsMobilePreview(!isMobilePreview)}
      />
      
      <main className={`flex-grow flex items-center justify-center ${isMobilePreview ? 'py-10' : 'container mx-auto px-4 py-8 max-w-6xl'}`}>
        {isMobilePreview ? (
          <div className="relative mx-auto border-gray-800 bg-gray-800 border-[14px] rounded-[2.5rem] h-[750px] w-[360px] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="rounded-[2rem] overflow-hidden w-full h-full bg-slate-50 flex flex-col">
              <div className="h-6 w-full bg-blue-600 flex justify-between items-center px-6 pt-1 text-[10px] text-white font-medium">
                <span>9:41</span>
                <div className="flex gap-1 items-center">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21l-12-18h24z"/></svg>
                </div>
              </div>
              <div className="flex-grow overflow-y-auto p-4 custom-scrollbar">
                {renderContent()}
              </div>
            </div>
          </div>
        ) : (
          renderContent()
        )}
      </main>

      {!isMobilePreview && <AIAssistant />}

      <footer className={`py-12 mt-auto ${isMobilePreview ? 'bg-slate-900 text-slate-500' : 'bg-slate-900 text-white'}`}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center border-b border-white/5 pb-8 mb-8">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                <div className="w-6 h-6 bg-blue-600 rounded-lg"></div>
                <p className="font-black uppercase tracking-tight text-lg">Kamat Logistics</p>
              </div>
              <p className="text-sm text-slate-400">Premium household relocation & commercial shifting services.</p>
            </div>
            <div className="flex flex-wrap justify-center md:justify-end gap-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
               <button onClick={() => handleViewChange('client')} className="hover:text-white transition-colors">Home</button>
               <button onClick={() => handleViewChange('tracking')} className="hover:text-white transition-colors">Track Order</button>
               <button onClick={() => handleViewChange('supervisor')} className="hover:text-blue-400 transition-colors">Staff Login</button>
               <button onClick={() => handleViewChange('admin')} className="hover:text-blue-400 transition-colors">Partner Panel</button>
            </div>
          </div>
          <div className="text-center">
            <p className="text-xs opacity-40">© 2024 Kamat Logistics & Relocation Pvt Ltd. All Rights Reserved.</p>
            <p className="text-[10px] mt-2 opacity-30 uppercase tracking-widest font-bold">Contact: +91-8828298313 | info@kamatlogistics.in</p>
          </div>
        </div>
      </footer>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
      `}</style>
    </div>
  );
};

export default App;
