import React, { useState } from 'react';
import { Booking, BookingStatus } from '../types';

interface TrackingPortalProps {
  bookings: Booking[];
}

const TrackingPortal: React.FC<TrackingPortalProps> = ({ bookings }) => {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResult, setSearchResult] = useState<Booking[] | null>(null);

  const handleTrack = () => {
    const trimmedQuery = query.trim().toUpperCase();
    if (!trimmedQuery) return;

    setIsSearching(true);
    
    // Simulate high-end search delay
    setTimeout(() => {
      const results = bookings.filter(b => 
        b.clientMobile === query.trim() || 
        b.id.toUpperCase() === trimmedQuery
      );
      setSearchResult(results.length > 0 ? results : []);
      setIsSearching(false);
    }, 800);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 px-4">
      <div className="bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] p-10 border border-slate-100 text-center animate-in fade-in duration-700">
        <div className="w-20 h-20 bg-blue-50 rounded-[2rem] flex items-center justify-center mx-auto mb-6 text-blue-600">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 mb-3 tracking-tight">Track Your Relocation</h2>
        <p className="text-slate-500 mb-10 max-w-sm mx-auto">Enter your Booking ID or Mobile Number to view real-time shifting status.</p>
        
        <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto p-2 bg-slate-50 rounded-[1.75rem] border border-slate-200 focus-within:ring-4 focus-within:ring-blue-100 transition-all">
          <input 
            type="text" 
            value={query} 
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleTrack()}
            className="flex-grow bg-transparent px-6 py-4 outline-none text-slate-900 font-medium placeholder:text-slate-400" 
            placeholder="Mobile or Booking ID"
          />
          <button 
            onClick={handleTrack}
            disabled={isSearching || !query.trim()}
            className="bg-blue-600 text-white px-8 py-4 rounded-[1.25rem] font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 active:scale-95 transition-all flex items-center justify-center gap-2 min-w-[140px]"
          >
            {isSearching ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Locating...</span>
              </>
            ) : (
              <span>Track Now</span>
            )}
          </button>
        </div>
      </div>

      {searchResult && !isSearching && (
        <div className="space-y-8 animate-in slide-in-from-bottom-10 duration-500">
          {searchResult.length === 0 ? (
            <div className="bg-white border-2 border-dashed border-slate-200 p-12 rounded-[2.5rem] text-center">
              <div className="w-16 h-16 bg-red-50 text-red-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
              </div>
              <h4 className="text-xl font-bold text-slate-900">No Bookings Found</h4>
              <p className="text-slate-500 mt-2 max-w-xs mx-auto">We couldn't find any move records for "{query}". Please check for typos and try again.</p>
            </div>
          ) : (
            searchResult.map(booking => (
              <div key={booking.id} className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100">
                <div className="bg-slate-900 text-white p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                  <div className="flex gap-4 items-center">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md">
                      <svg className="w-6 h-6 text-blue-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" /></svg>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest leading-none mb-1">Move Identification</p>
                      <p className="text-2xl font-black tracking-tight">{booking.id}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right hidden sm:block">
                      <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest leading-none mb-1">Shifting Date</p>
                      <p className="text-sm font-bold">{booking.shiftingDate}</p>
                    </div>
                    <div className="h-10 w-px bg-white/10 mx-2 hidden sm:block"></div>
                    <span className={`px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest shadow-lg ${
                      booking.status === BookingStatus.FULLY_PAID ? 'bg-green-500 text-white shadow-green-500/20' : 
                      booking.status === BookingStatus.CANCELLED ? 'bg-red-500 text-white shadow-red-500/20' :
                      'bg-blue-600 text-white shadow-blue-500/20'
                    }`}>
                      {booking.status}
                    </span>
                  </div>
                </div>

                <div className="p-8 sm:p-12">
                  {/* Status Bar */}
                  <div className="mb-16">
                    <div className="flex justify-between relative max-w-2xl mx-auto">
                      {['Booked', 'Assigned', 'Moving', 'Finished'].map((stepName, idx) => {
                        const isCompleted = 
                          (idx === 0) || 
                          (idx === 1 && booking.supervisor) || 
                          (idx === 2 && (booking.status === BookingStatus.IN_TRANSIT || booking.status === BookingStatus.DELIVERED || booking.status === BookingStatus.FULLY_PAID)) ||
                          (idx === 3 && (booking.status === BookingStatus.DELIVERED || booking.status === BookingStatus.FULLY_PAID));
                        
                        const isCurrent = 
                          (idx === 0 && !booking.supervisor) ||
                          (idx === 1 && booking.supervisor && booking.status === BookingStatus.PENDING) ||
                          (idx === 2 && booking.status === BookingStatus.IN_TRANSIT) ||
                          (idx === 3 && (booking.status === BookingStatus.DELIVERED || booking.status === BookingStatus.FULLY_PAID));

                        return (
                          <div key={stepName} className="flex flex-col items-center z-10 transition-all duration-500">
                            <div className={`w-12 h-12 rounded-[1.25rem] flex items-center justify-center text-sm font-black border-4 transition-all duration-700 ${
                              isCompleted ? 'bg-blue-600 border-blue-50 text-white shadow-xl shadow-blue-100' : 'bg-white border-slate-100 text-slate-300'
                            } ${isCurrent ? 'ring-4 ring-blue-500/20 scale-110' : ''}`}>
                              {isCompleted ? (
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                              ) : idx + 1}
                            </div>
                            <span className={`text-[10px] mt-4 font-black uppercase tracking-widest ${isCompleted ? 'text-slate-900' : 'text-slate-300'}`}>{stepName}</span>
                          </div>
                        );
                      })}
                      <div className="absolute top-6 left-0 w-full h-1 bg-slate-100 -z-0 rounded-full"></div>
                      <div 
                        className="absolute top-6 left-0 h-1 bg-blue-600 transition-all duration-1000 ease-in-out -z-0 rounded-full" 
                        style={{ 
                          width: booking.status === BookingStatus.FULLY_PAID || booking.status === BookingStatus.DELIVERED ? '100%' :
                                 booking.status === BookingStatus.IN_TRANSIT ? '66.6%' :
                                 booking.supervisor ? '33.3%' : '0%'
                        }}
                      ></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="space-y-6">
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100 pb-3">Route Information</h4>
                      <div className="space-y-6">
                        <div className="relative pl-8">
                          <div className="absolute left-0 top-1 w-3 h-3 rounded-full bg-blue-500 ring-4 ring-blue-50"></div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Pickup Address</p>
                          <p className="text-sm font-bold text-slate-800 leading-relaxed">{booking.pickupAddress}</p>
                          <p className="text-[10px] text-slate-500 mt-1">Floor {booking.pickupFloor} • {booking.pickupLift ? 'Lift Available' : 'No Lift'}</p>
                        </div>
                        <div className="relative pl-8">
                          <div className="absolute left-0 top-1 w-3 h-3 rounded-full bg-green-500 ring-4 ring-green-50"></div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Delivery Destination</p>
                          <p className="text-sm font-bold text-slate-800 leading-relaxed">{booking.deliveryAddress}</p>
                          <p className="text-[10px] text-slate-500 mt-1">Floor {booking.deliveryFloor} • {booking.deliveryLift ? 'Lift Available' : 'No Lift'}</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100 pb-3">Move Team</h4>
                      <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100">
                        {booking.supervisor ? (
                          <div className="flex items-center gap-4">
                            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm border border-slate-200">
                              <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/></svg>
                            </div>
                            <div>
                              <p className="text-sm font-black text-slate-900">{booking.supervisor}</p>
                              <p className="text-xs font-bold text-blue-600 mt-0.5">{booking.supervisorMobile}</p>
                              <button 
                                onClick={() => window.open(`tel:${booking.supervisorMobile}`)}
                                className="mt-2 text-[10px] font-black uppercase text-slate-500 hover:text-blue-600 transition-colors"
                              >
                                Contact Supervisor
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center py-4 text-center">
                            <div className="w-10 h-10 border-2 border-slate-200 border-t-blue-500 rounded-full animate-spin mb-4"></div>
                            <p className="text-xs font-bold text-slate-500 italic">Assigning a Move Supervisor...</p>
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Schedule Info</p>
                        <p className="text-sm font-bold text-slate-800">{booking.shiftingDate} at {booking.timeSlot}</p>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100 pb-3">Financial Overview</h4>
                      <div className="bg-slate-900 rounded-[2rem] p-8 text-white shadow-xl">
                        <div className="flex justify-between items-center mb-4">
                           <span className="text-[10px] font-bold text-slate-500 uppercase">Total Move Cost</span>
                           <span className="font-black text-xl">₹{booking.quote.total.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center mb-6 text-green-400 border-b border-white/10 pb-4">
                           <span className="text-[10px] font-bold uppercase">Token Paid</span>
                           <span className="font-black">₹500</span>
                        </div>
                        <div className="flex justify-between items-end">
                           <div>
                             <p className="text-[10px] font-bold text-slate-500 uppercase leading-none mb-1">Outstanding</p>
                             <p className="text-2xl font-black text-blue-400">₹{(booking.quote.total - 500).toLocaleString()}</p>
                           </div>
                           <button className="bg-white text-slate-900 px-4 py-2 rounded-xl text-[10px] font-black uppercase hover:bg-blue-400 transition-colors">
                              Pay Now
                           </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {booking.supervisorNotes && (
                    <div className="mt-12 p-8 bg-blue-50 border border-blue-100 rounded-[2rem] relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-4 text-blue-100 group-hover:scale-110 transition-transform">
                        <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.8954 13.1216 16 12.017 16H9.01703V14H12.017C14.2262 14 16.017 15.7909 16.017 18V21H14.017ZM14.017 21H16.017V23H14.017V21ZM5.01703 14H2.01703V12H5.01703V14ZM12.017 2C17.54 2 22.017 6.47715 22.017 12C22.017 14.1398 21.3482 16.1107 20.2081 17.7324L21.7317 19.256L20.3175 20.6702L18.7939 19.1466C17.1722 20.2867 15.2013 20.9555 13.0615 20.9555C7.53864 20.9555 3.06149 16.4784 3.06149 10.9555C3.06149 5.43265 7.53864 0.955505 13.0615 0.955505L12.017 2Z"/></svg>
                      </div>
                      <div className="relative">
                        <p className="text-[10px] font-black text-blue-700 uppercase tracking-widest mb-3">Latest Supervisor Update</p>
                        <p className="text-slate-700 font-medium italic leading-relaxed">"{booking.supervisorNotes}"</p>
                        <p className="text-[9px] font-bold text-slate-400 mt-4 uppercase">Last updated: {new Date().toLocaleDateString()}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}
      
      {!searchResult && !isSearching && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in duration-1000">
           {[
             { title: 'Always Informed', text: 'Get real-time updates as our team progresses.' },
             { title: 'Secure Handling', text: 'Full supervision for your valuable belongings.' },
             { title: 'Digital Receipts', text: 'Access all move documentation instantly.' }
           ].map((feat, i) => (
             <div key={i} className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100 text-center">
                <h5 className="font-black text-slate-900 text-xs uppercase tracking-widest mb-2">{feat.title}</h5>
                <p className="text-xs text-slate-500 leading-relaxed">{feat.text}</p>
             </div>
           ))}
        </div>
      )}
    </div>
  );
};

export default TrackingPortal;