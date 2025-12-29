
import React, { useState } from 'react';
import { Booking, BookingStatus } from '../types';

interface SupervisorPanelProps {
  bookings: Booking[];
  onUpdateStatus: (id: string, status: BookingStatus, notes: string) => void;
}

const SupervisorPanel: React.FC<SupervisorPanelProps> = ({ bookings, onUpdateStatus }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mobile, setMobile] = useState('');
  const [token, setToken] = useState('');
  const [error, setError] = useState('');

  const assignedTasks = bookings.filter(b => b.supervisorMobile === mobile);

  const handleLogin = () => {
    // In a real app, verify against supervisors list. Here we just mock it for demo.
    if (mobile && token) {
      setIsLoggedIn(true);
      setError('');
    } else {
      setError('Please enter both mobile and token');
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="max-w-md mx-auto mt-12 bg-white rounded-xl shadow-xl p-8 border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">Supervisor Login</h2>
        <div className="space-y-4">
          {error && <p className="text-red-500 text-sm bg-red-50 p-2 rounded text-center border border-red-100">{error}</p>}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Mobile Number</label>
            <input 
              type="tel" value={mobile} onChange={(e) => setMobile(e.target.value)}
              className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500" placeholder="Your 10-digit mobile"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Login Token</label>
            <input 
              type="password" value={token} onChange={(e) => setToken(e.target.value)}
              className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter your token"
            />
          </div>
          <button 
            onClick={handleLogin}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition"
          >
            Access My Tasks
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-4 rounded-xl border shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-slate-800">My Task Queue</h2>
          <p className="text-sm text-slate-500">Logged in as: {mobile}</p>
        </div>
        <button 
          onClick={() => setIsLoggedIn(false)}
          className="text-slate-400 hover:text-red-500 transition text-sm font-medium"
        >
          Logout
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {assignedTasks.length === 0 ? (
          <div className="col-span-full py-20 text-center bg-white rounded-xl border border-dashed text-slate-400">
            No active tasks assigned to you.
          </div>
        ) : (
          assignedTasks.map(task => (
            <div key={task.id} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-slate-50 px-4 py-3 border-b flex justify-between items-center">
                <span className="font-bold text-blue-600">{task.id}</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                  task.status === BookingStatus.FULLY_PAID ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                }`}>
                  {task.status}
                </span>
              </div>
              
              <div className="p-4 space-y-3 flex-grow">
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Client</p>
                  <p className="font-semibold text-slate-800">{task.clientName}</p>
                  <p className="text-xs text-blue-500">{task.clientMobile}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <p className="font-bold text-slate-400 uppercase">From</p>
                    <p className="truncate" title={task.pickupAddress}>{task.pickupAddress}</p>
                  </div>
                  <div>
                    <p className="font-bold text-slate-400 uppercase">To</p>
                    <p className="truncate" title={task.deliveryAddress}>{task.deliveryAddress}</p>
                  </div>
                </div>

                <div className="pt-2">
                  <p className="text-xs font-bold text-slate-400 uppercase mb-2">Update Status</p>
                  <div className="grid grid-cols-2 gap-2">
                    <button 
                      onClick={() => onUpdateStatus(task.id, BookingStatus.IN_TRANSIT, task.supervisorNotes)}
                      className="text-[10px] font-bold bg-blue-50 text-blue-600 px-2 py-2 rounded hover:bg-blue-100 transition"
                    >
                      MARK IN-TRANSIT
                    </button>
                    <button 
                      onClick={() => onUpdateStatus(task.id, BookingStatus.DELIVERED, task.supervisorNotes)}
                      className="text-[10px] font-bold bg-green-50 text-green-600 px-2 py-2 rounded hover:bg-green-100 transition"
                    >
                      MARK DELIVERED
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase">Work Notes</label>
                  <textarea 
                    value={task.supervisorNotes}
                    onChange={(e) => onUpdateStatus(task.id, task.status, e.target.value)}
                    className="w-full border rounded-lg p-2 text-sm outline-none mt-1 focus:ring-1 focus:ring-blue-500"
                    placeholder="Enter notes about shifting..."
                    rows={2}
                  />
                </div>
              </div>

              <div className="bg-slate-50 p-4 border-t mt-auto">
                <button 
                  onClick={() => window.open(`tel:${task.clientMobile}`)}
                  className="w-full bg-slate-900 text-white py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20 15.5c-1.25 0-2.45-.2-3.57-.57a1.02 1.02 0 00-1.02.24l-2.2 2.2a15.05 15.05 0 01-6.59-6.59l2.2-2.21a.96.96 0 00.25-1.02c-.37-1.12-.57-2.32-.57-3.57 0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.5c0-.55-.45-1-1-1z" /></svg>
                  Call Client
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SupervisorPanel;
