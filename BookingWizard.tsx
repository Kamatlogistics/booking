
import React, { useState } from 'react';
import { ShiftingType, Booking, BookingStatus, RelocationItem, Quote } from '../types';
import { TIME_SLOTS, PREDEFINED_ITEMS, TOKEN_AMOUNT } from '../constants';
import { computeQuote, generateBookingId, determineShiftingType } from '../utils/calculations';

interface BookingWizardProps {
  onComplete: (booking: Booking) => void;
}

const BookingWizard: React.FC<BookingWizardProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    clientName: '',
    clientMobile: '',
    clientEmail: '',
    shiftingDate: '',
    timeSlot: TIME_SLOTS[0],
    pickupAddress: '',
    pickupFloor: 1,
    pickupLift: true,
    deliveryAddress: '',
    deliveryFloor: 1,
    deliveryLift: true,
    distanceKm: 0,
    goodsValue: 0,
    manualCharges: 0,
    discount: 0,
    items: [] as RelocationItem[]
  });

  const [customItem, setCustomItem] = useState({ name: '', cft: '' });
  const [completedBooking, setCompletedBooking] = useState<Booking | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setFormData(prev => ({ ...prev, [name]: val }));
  };

  const addItem = (itemName: string) => {
    const itemInfo = PREDEFINED_ITEMS.find(i => i.name === itemName);
    if (!itemInfo) return;

    setFormData(prev => {
      const existing = prev.items.find(i => i.name === itemName);
      if (existing) {
        return {
          ...prev,
          items: prev.items.map(i => i.name === itemName ? { ...i, qty: i.qty + 1 } : i)
        };
      }
      return {
        ...prev,
        items: [...prev.items, { name: itemInfo.name, cft: itemInfo.cft, qty: 1 }]
      };
    });
  };

  const addCustomItem = () => {
    if (!customItem.name || !customItem.cft) return;
    const cftValue = parseFloat(customItem.cft);
    if (isNaN(cftValue) || cftValue <= 0) return;

    setFormData(prev => {
      const existing = prev.items.find(i => i.name.toLowerCase() === customItem.name.toLowerCase());
      if (existing) {
        return { ...prev, items: prev.items.map(i => i.name.toLowerCase() === customItem.name.toLowerCase() ? { ...i, qty: i.qty + 1 } : i) };
      }
      return { ...prev, items: [...prev.items, { name: customItem.name, cft: cftValue, qty: 1 }] };
    });
    setCustomItem({ name: '', cft: '' });
  };

  const updateItemQty = (name: string, delta: number) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.map(i => i.name === name ? { ...i, qty: Math.max(1, i.qty + delta) } : i)
    }));
  };

  const removeItem = (name: string) => {
    setFormData(prev => ({ ...prev, items: prev.items.filter(i => i.name !== name) }));
  };

  const calculateFinalQuote = (): Quote => {
    const totalCFT = formData.items.reduce((sum, i) => sum + i.cft * i.qty, 0);
    const shiftingType = determineShiftingType(formData.distanceKm, totalCFT);
    return computeQuote(formData.items, shiftingType, formData.distanceKm, formData.pickupFloor, formData.pickupLift, formData.deliveryFloor, formData.deliveryLift, formData.goodsValue, formData.manualCharges, formData.discount);
  };

  const sendToWhatsApp = (booking: Booking) => {
    const adminPhone = "918828298313"; // Your business phone
    const text = `*NEW BOOKING CONFIRMED*%0A%0A` +
                 `*Booking ID:* ${booking.id}%0A` +
                 `*Name:* ${booking.clientName}%0A` +
                 `*Route:* ${booking.pickupAddress} ➔ ${booking.deliveryAddress}%0A` +
                 `*Date:* ${booking.shiftingDate}%0A` +
                 `*Amount:* ₹${booking.quote.total}%0A` +
                 `*Token:* ₹${TOKEN_AMOUNT} PAID%0A%0A` +
                 `Check details in dashboard.`;
    window.open(`https://wa.me/${adminPhone}?text=${text}`, '_blank');
  };

  const handleConfirmToken = () => {
    const quote = calculateFinalQuote();
    const totalCFT = formData.items.reduce((sum, i) => sum + i.cft * i.qty, 0);
    const shiftingType = determineShiftingType(formData.distanceKm, totalCFT);

    const booking: Booking = {
      id: generateBookingId(),
      ...formData,
      shiftingType,
      tokenPaid: true,
      balancePaid: false,
      supervisor: '',
      supervisorMobile: '',
      team: '',
      status: BookingStatus.PENDING,
      supervisorNotes: '',
      timestamp: new Date().toLocaleString(),
      quote
    };
    setCompletedBooking(booking);
    onComplete(booking);
    setStep(5);
  };

  if (step === 5 && completedBooking) {
    return (
      <div className="bg-white rounded-[2.5rem] shadow-2xl p-8 sm:p-12 text-center max-w-2xl mx-auto border border-slate-100 animate-in zoom-in duration-500">
        <div className="mb-8 inline-flex items-center justify-center w-24 h-24 bg-green-50 text-green-600 rounded-[2rem] shadow-sm">
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 mb-3 tracking-tight">Booking Successful!</h2>
        <p className="text-slate-500 mb-10">Your Move ID: <span className="text-blue-600 font-bold tracking-widest">{completedBooking.id}</span></p>
        
        <div className="bg-slate-50 rounded-[2rem] p-8 text-left mb-10 space-y-4 border border-slate-100 divide-y divide-slate-200/60">
          <div className="flex justify-between py-1">
            <span className="text-slate-500 font-medium">Pickup</span>
            <span className="text-slate-900 font-bold truncate max-w-[180px]">{completedBooking.pickupAddress}</span>
          </div>
          <div className="flex justify-between pt-4">
            <span className="text-slate-500 font-medium">Date</span>
            <span className="text-slate-900 font-bold">{completedBooking.shiftingDate}</span>
          </div>
          <div className="flex justify-between pt-4">
            <span className="text-slate-500 font-medium">Total Quote</span>
            <span className="text-slate-900 font-bold text-lg">₹{completedBooking.quote.total.toLocaleString()}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <button 
            onClick={() => sendToWhatsApp(completedBooking)}
            className="w-full bg-green-600 text-white py-5 rounded-[1.5rem] font-black shadow-xl hover:bg-green-700 transition-all transform active:scale-[0.98] flex items-center justify-center gap-3"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
            CONFIRM ON WHATSAPP
          </button>
          
          <button 
            onClick={() => window.location.reload()}
            className="w-full text-slate-400 font-bold py-4 text-xs uppercase tracking-widest hover:text-slate-600 transition-colors"
          >
            Go Back Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.08)] overflow-hidden border border-slate-100 animate-in fade-in duration-500 max-w-4xl mx-auto w-full">
      <div className="bg-slate-50/80 border-b border-slate-100 px-6 py-8 backdrop-blur-md">
        <div className="flex justify-between max-w-xl mx-auto relative px-4">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex flex-col items-center z-10 transition-all duration-300">
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-sm font-bold transition-all duration-500 ${step >= s ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 ring-4 ring-blue-50' : 'bg-slate-200 text-slate-500 ring-4 ring-transparent'}`}>
                {step > s ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" /></svg>
                ) : s}
              </div>
              <span className={`text-[10px] mt-2 font-bold uppercase tracking-wider ${step >= s ? 'text-blue-600' : 'text-slate-400'}`}>
                {s === 1 ? 'Details' : s === 2 ? 'Routes' : s === 3 ? 'Inventory' : 'Confirm'}
              </span>
            </div>
          ))}
          <div className="absolute top-5 left-0 w-full h-1 bg-slate-200 -z-0 rounded-full"></div>
          <div className="absolute top-5 left-0 h-1 bg-blue-600 transition-all duration-500 ease-out -z-0 rounded-full" style={{ width: `${((step-1)/3) * 100}%` }}></div>
        </div>
      </div>

      <div className="p-8 sm:p-12">
        {step === 1 && (
          <div className="space-y-8 animate-in slide-in-from-right-10 duration-500">
            <div>
              <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">Let's get started</h3>
              <p className="text-slate-500 mt-1">Provide your contact details so we can manage your move.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                <input 
                  type="text" name="clientName" value={formData.clientName} onChange={handleInputChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-base focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all placeholder:text-slate-300" placeholder="e.g. Rahul Sharma" 
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Mobile Number</label>
                <input 
                  type="tel" name="clientMobile" value={formData.clientMobile} onChange={handleInputChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-base focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all placeholder:text-slate-300" placeholder="10-digit primary contact"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                <input 
                  type="email" name="clientEmail" value={formData.clientEmail} onChange={handleInputChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-base focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all placeholder:text-slate-300" placeholder="For booking confirmations"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Moving Date</label>
                <input 
                  type="date" name="shiftingDate" value={formData.shiftingDate} onChange={handleInputChange}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-base focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all"
                />
              </div>
              <div className="space-y-1.5 md:col-span-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Preferred Time Window</label>
                <div className="flex flex-wrap gap-2 mt-1">
                  {TIME_SLOTS.map(slot => (
                    <button 
                      key={slot}
                      onClick={() => setFormData({...formData, timeSlot: slot})}
                      className={`px-6 py-3 rounded-2xl text-xs font-bold border transition-all ${formData.timeSlot === slot ? 'bg-blue-600 border-blue-600 text-white shadow-lg' : 'bg-white border-slate-200 text-slate-600 hover:border-slate-400'}`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            <button 
              disabled={!formData.clientName || !formData.clientMobile || !formData.shiftingDate}
              onClick={() => setStep(2)}
              className="w-full bg-blue-600 text-white py-5 rounded-[1.5rem] font-bold shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all disabled:opacity-50 disabled:shadow-none"
            >
              Set Pickup & Delivery Points
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8 animate-in slide-in-from-right-10 duration-500">
             <div>
              <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">Route & logistics</h3>
              <p className="text-slate-500 mt-1">Specify where we pick up and deliver your valuables.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-5">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Origin Address</h4>
                </div>
                <textarea 
                  name="pickupAddress" value={formData.pickupAddress} onChange={handleInputChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all placeholder:text-slate-300 h-32" 
                  placeholder="Street, Landmark, City..."
                />
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Floor</label>
                    <input type="number" name="pickupFloor" value={formData.pickupFloor} onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 mt-1" />
                  </div>
                  <div className="flex items-end pb-3">
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <div className={`w-12 h-7 rounded-full p-1 transition-all ${formData.pickupLift ? 'bg-blue-600' : 'bg-slate-300'}`}>
                        <div className={`w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${formData.pickupLift ? 'translate-x-5' : 'translate-x-0'}`}></div>
                      </div>
                      <input type="checkbox" name="pickupLift" checked={formData.pickupLift} onChange={handleInputChange} className="hidden" />
                      <span className="text-xs font-bold text-slate-600 group-hover:text-blue-600 transition-colors">Has Lift</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Destination</h4>
                </div>
                <textarea 
                  name="deliveryAddress" value={formData.deliveryAddress} onChange={handleInputChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all placeholder:text-slate-300 h-32"
                  placeholder="Complete destination address..."
                />
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Floor</label>
                    <input type="number" name="deliveryFloor" value={formData.deliveryFloor} onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 mt-1" />
                  </div>
                  <div className="flex items-end pb-3">
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <div className={`w-12 h-7 rounded-full p-1 transition-all ${formData.deliveryLift ? 'bg-blue-600' : 'bg-slate-300'}`}>
                        <div className={`w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${formData.deliveryLift ? 'translate-x-5' : 'translate-x-0'}`}></div>
                      </div>
                      <input type="checkbox" name="deliveryLift" checked={formData.deliveryLift} onChange={handleInputChange} className="hidden" />
                      <span className="text-xs font-bold text-slate-600 group-hover:text-blue-600 transition-colors">Has Lift</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 rounded-3xl p-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Distance (KM)</label>
                <input type="number" name="distanceKm" value={formData.distanceKm} onChange={handleInputChange} className="w-full bg-white/10 border border-white/10 text-white rounded-2xl px-5 py-4 text-xl font-bold focus:ring-2 focus:ring-blue-500 outline-none" placeholder="0" />
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Declared Goods Value (₹)</label>
                <input type="number" name="goodsValue" value={formData.goodsValue} onChange={handleInputChange} className="w-full bg-white/10 border border-white/10 text-white rounded-2xl px-5 py-4 text-xl font-bold focus:ring-2 focus:ring-blue-500 outline-none" placeholder="0" />
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button onClick={() => setStep(1)} className="px-8 bg-slate-100 text-slate-600 font-bold py-5 rounded-[1.5rem] hover:bg-slate-200 transition-all">Back</button>
              <button 
                onClick={() => setStep(3)} 
                disabled={!formData.pickupAddress || !formData.deliveryAddress || !formData.distanceKm} 
                className="flex-grow bg-blue-600 text-white font-bold py-5 rounded-[1.5rem] shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all disabled:opacity-50 disabled:shadow-none"
              >
                Continue to Inventory
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-8 animate-in slide-in-from-right-10 duration-500">
            <div>
              <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">Select Items</h3>
              <p className="text-slate-500 mt-1">Select items to calculate volume (CFT) and choose the right vehicle.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-slate-50 rounded-[2rem] p-6 border border-slate-200">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 mb-3 block">Common Items</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                    {PREDEFINED_ITEMS.sort((a,b) => a.name.localeCompare(b.name)).map(item => (
                      <button 
                        key={item.name} 
                        onClick={() => addItem(item.name)}
                        className="bg-white border border-slate-100 p-4 rounded-2xl hover:border-blue-300 hover:bg-blue-50 transition-all group shadow-sm"
                      >
                        <p className="text-[10px] font-bold text-slate-800 text-left line-clamp-2 leading-tight h-8">{item.name}</p>
                        <div className="flex justify-between items-center mt-2">
                          <span className="text-[9px] font-bold text-blue-500 uppercase tracking-tighter">{item.cft} CFT</span>
                          <span className="w-5 h-5 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-[10px] font-black opacity-0 group-hover:opacity-100 transition-opacity">+</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-blue-600 rounded-[2rem] p-8 text-white">
                  <h4 className="font-bold text-sm mb-4 uppercase tracking-widest text-blue-100">Add Custom Items</h4>
                  <div className="flex gap-3">
                    <input 
                      type="text" placeholder="Item Name" value={customItem.name} 
                      onChange={(e) => setCustomItem({...customItem, name: e.target.value})}
                      className="flex-grow bg-white/10 border border-white/20 rounded-2xl px-4 py-3 text-sm focus:bg-white focus:text-slate-900 outline-none transition-all placeholder:text-blue-200"
                    />
                    <input 
                      type="number" placeholder="CFT" value={customItem.cft}
                      onChange={(e) => setCustomItem({...customItem, cft: e.target.value})}
                      className="w-24 bg-white/10 border border-white/20 rounded-2xl px-4 py-3 text-sm focus:bg-white focus:text-slate-900 outline-none transition-all placeholder:text-blue-200"
                    />
                    <button onClick={addCustomItem} className="bg-white text-blue-600 font-black px-6 rounded-2xl hover:scale-105 active:scale-95 transition-all">ADD</button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col h-full">
                <div className="bg-white border border-slate-200 rounded-[2rem] flex-grow shadow-sm flex flex-col overflow-hidden">
                  <div className="bg-slate-50 px-6 py-5 border-b flex justify-between items-center">
                    <h4 className="font-black text-xs text-slate-400 uppercase tracking-widest">Selected Inventory</h4>
                    <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-[10px] font-bold">{formData.items.length} Unique</span>
                  </div>
                  <div className="flex-grow overflow-y-auto p-4 space-y-3 min-h-[400px] max-h-[500px] custom-scrollbar">
                    {formData.items.length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-slate-300 py-20">
                        <svg className="w-16 h-16 mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                        <p className="font-bold text-xs uppercase tracking-widest text-center">Your list is empty.<br/>Select items on the left.</p>
                      </div>
                    ) : (
                      formData.items.map(item => (
                        <div key={item.name} className="flex items-center justify-between bg-white border border-slate-100 p-4 rounded-2xl shadow-sm hover:shadow-md transition-shadow animate-in slide-in-from-right-5">
                          <div className="flex-grow min-w-0 pr-4">
                            <p className="font-bold text-slate-800 text-sm truncate" title={item.name}>{item.name}</p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase">{(item.cft * item.qty).toFixed(1)} Total CFT</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center bg-slate-100 rounded-xl overflow-hidden p-1">
                              <button onClick={() => updateItemQty(item.name, -1)} className="w-8 h-8 flex items-center justify-center text-slate-500 hover:bg-slate-200 transition-colors">-</button>
                              <span className="w-8 text-center font-bold text-slate-800 text-xs">{item.qty}</span>
                              <button onClick={() => updateItemQty(item.name, 1)} className="w-8 h-8 flex items-center justify-center text-slate-500 hover:bg-slate-200 transition-colors">+</button>
                            </div>
                            <button onClick={() => removeItem(item.name)} className="text-slate-300 hover:text-red-500 transition-colors">
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m4-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                  <div className="bg-slate-900 text-white p-8">
                     <div className="flex justify-between items-center">
                        <div>
                          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Total Volume</p>
                          <p className="text-4xl font-black">{formData.items.reduce((sum, i) => sum + i.cft * i.qty, 0).toFixed(1)} <span className="text-sm font-medium opacity-40">CFT</span></p>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Vehicle Size</p>
                          <p className="text-lg font-bold text-blue-400">
                             {(() => {
                               const cft = formData.items.reduce((sum, i) => sum + i.cft * i.qty, 0);
                               if (cft === 0) return '---';
                               if (cft <= 200) return 'Tata Ace';
                               if (cft <= 270) return 'Pickup';
                               if (cft <= 410) return 'Tata 407';
                               if (cft <= 560) return 'Eicher 14ft';
                               if (cft <= 710) return 'Eicher 17ft';
                               return 'Eicher 20ft+';
                             })()}
                          </p>
                        </div>
                     </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button onClick={() => setStep(2)} className="px-8 bg-slate-100 text-slate-600 font-bold py-5 rounded-[1.5rem] hover:bg-slate-200 transition-all">Back</button>
              <button 
                onClick={() => setStep(4)} 
                disabled={formData.items.length === 0} 
                className="flex-grow bg-blue-600 text-white font-bold py-5 rounded-[1.5rem] shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all disabled:opacity-50 disabled:shadow-none"
              >
                Review Price
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-10 animate-in slide-in-from-right-10 duration-500">
            <div>
              <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight text-center">Confirm Your Move</h3>
              <p className="text-slate-500 mt-1 text-center">Review your details and pay the token to confirm.</p>
            </div>

            {(() => {
              const quote = calculateFinalQuote();
              return (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                  <div className="space-y-6">
                    <div className="bg-slate-50 rounded-[2.5rem] p-10 border border-slate-200">
                       <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6 border-b pb-4">Move Summary</h4>
                       <div className="space-y-6 text-sm">
                          <div className="flex gap-4">
                            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 font-bold">A</div>
                            <div>
                               <p className="font-black text-slate-400 uppercase text-[10px]">Pickup From</p>
                               <p className="font-bold text-slate-800 mt-0.5">{formData.pickupAddress}</p>
                            </div>
                          </div>
                          <div className="flex gap-4">
                            <div className="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0 font-bold">B</div>
                            <div>
                               <p className="font-black text-slate-400 uppercase text-[10px]">Delivery To</p>
                               <p className="font-bold text-slate-800 mt-0.5">{formData.deliveryAddress}</p>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-6 pl-12">
                             <div>
                                <p className="font-black text-slate-400 uppercase text-[10px]">Distance</p>
                                <p className="font-bold text-slate-800">{formData.distanceKm} KM</p>
                             </div>
                             <div>
                                <p className="font-black text-slate-400 uppercase text-[10px]">Date</p>
                                <p className="font-bold text-slate-800">{formData.shiftingDate}</p>
                             </div>
                          </div>
                       </div>
                    </div>

                    <div className="bg-slate-50 rounded-[2.5rem] p-10 border border-slate-200">
                       <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6 border-b pb-4">Important Notes</h4>
                       <ul className="space-y-3 text-xs text-slate-500">
                          <li className="flex gap-3">
                             <span className="text-blue-500 font-bold">•</span>
                             Professional packing materials included.
                          </li>
                          <li className="flex gap-3">
                             <span className="text-blue-500 font-bold">•</span>
                             Our team will call 24 hours before move.
                          </li>
                          <li className="flex gap-3">
                             <span className="text-blue-500 font-bold">•</span>
                             Token amount is non-refundable if cancelled within 48 hours.
                          </li>
                       </ul>
                    </div>
                  </div>

                  <div className="bg-white border-4 border-blue-600 rounded-[3rem] p-10 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 -mr-16 -mt-16 rounded-full"></div>
                    
                    <h4 className="text-xs font-black text-blue-600 uppercase tracking-widest mb-8 text-center bg-blue-50 py-3 rounded-full">Quotation</h4>
                    
                    <div className="space-y-4">
                       <div className="flex justify-between text-slate-500 text-sm">
                          <span>Base Freight</span>
                          <span className="font-bold text-slate-800">₹{quote.amount.toLocaleString()}</span>
                       </div>
                       <div className="flex justify-between text-slate-500 text-sm">
                          <span>Distance Surcharge</span>
                          <span className="font-bold text-slate-800">₹{quote.distanceCharge.toLocaleString()}</span>
                       </div>
                       <div className="flex justify-between text-slate-500 text-sm">
                          <span>Packing & Labor</span>
                          <span className="font-bold text-slate-800">₹{(quote.packingCost + quote.loadingCost + quote.unloadingCost).toLocaleString()}</span>
                       </div>
                       <div className="flex justify-between text-slate-500 text-sm">
                          <span>Transit Insurance</span>
                          <span className="font-bold text-slate-800">₹{quote.insurance.toLocaleString()}</span>
                       </div>
                       
                       <div className="pt-6 border-t-2 border-slate-100 flex justify-between items-end">
                          <div>
                             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Grand Total</p>
                             <p className="text-4xl font-black text-slate-900 tracking-tighter">₹{quote.total.toLocaleString()}</p>
                          </div>
                          <div className="text-right">
                             <p className="text-[10px] font-black text-green-600 uppercase tracking-widest">Confirmation Token</p>
                             <p className="text-xl font-black text-green-600">₹{TOKEN_AMOUNT}</p>
                          </div>
                       </div>
                    </div>

                    <div className="mt-10 bg-blue-50 rounded-3xl p-6 text-center">
                       <p className="text-xs text-blue-600 font-bold mb-4">Secured Date Reservation</p>
                       <button 
                        onClick={handleConfirmToken}
                        className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black shadow-xl shadow-blue-200 hover:scale-105 active:scale-95 transition-all"
                       >
                        CONFIRM & PAY ₹{TOKEN_AMOUNT}
                       </button>
                    </div>

                    <p className="text-[10px] text-slate-400 text-center mt-6 uppercase font-bold tracking-widest">Pay remaining on move day</p>
                  </div>
                </div>
              );
            })()}

            <div className="flex justify-center pt-4">
              <button onClick={() => setStep(3)} className="text-slate-400 hover:text-slate-600 font-bold uppercase text-[10px] tracking-widest border-b-2 border-transparent hover:border-slate-300 pb-1 transition-all">Go back to items</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingWizard;
