
import React, { useState } from 'react';
import { Booking, Supervisor, BookingStatus } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface AdminPanelProps {
  bookings: Booking[];
  supervisors: Supervisor[];
  onUpdate: (id: string, updated: Partial<Booking>) => void;
  onDelete: (id: string) => void;
  onAddSupervisor: (s: Supervisor) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ bookings, supervisors, onUpdate, onDelete, onAddSupervisor }) => {
  const [activeTab, setActiveTab] = useState<'bookings' | 'supervisors' | 'stats'>('bookings');
  const [filterDate, setFilterDate] = useState('');
  const [newSup, setNewSup] = useState({ name: '', mobile: '', token: '' });

  const filteredBookings = bookings.filter(b => filterDate ? b.shiftingDate === filterDate : true)
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  const chartData = [
    { name: 'Pending', value: bookings.filter(b => b.status === BookingStatus.PENDING).length },
    { name: 'In Transit', value: bookings.filter(b => b.status === BookingStatus.IN_TRANSIT).length },
    { name: 'Delivered', value: bookings.filter(b => b.status === BookingStatus.DELIVERED).length },
    { name: 'Paid', value: bookings.filter(b => b.status === BookingStatus.FULLY_PAID).length },
  ];

  const COLORS = ['#94a3b8', '#3b82f6', '#10b981', '#6366f1'];

  const handleAssignSupervisor = (bookingId: string, supervisorMobile: string) => {
    const sup = supervisors.find(s => s.mobile === supervisorMobile);
    if (sup) {
      onUpdate(bookingId, { supervisor: sup.name, supervisorMobile: sup.mobile });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-2xl font-bold text-slate-800">Admin Dashboard</h2>
        <div className="flex bg-slate-100 p-1 rounded-lg">
          <button 
            onClick={() => setActiveTab('bookings')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition ${activeTab === 'bookings' ? 'bg-white shadow text-blue-600' : 'text-slate-600'}`}
          >
            Bookings
          </button>
          <button 
            onClick={() => setActiveTab('supervisors')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition ${activeTab === 'supervisors' ? 'bg-white shadow text-blue-600' : 'text-slate-600'}`}
          >
            Supervisors
          </button>
          <button 
            onClick={() => setActiveTab('stats')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition ${activeTab === 'stats' ? 'bg-white shadow text-blue-600' : 'text-slate-600'}`}
          >
            Stats
          </button>
        </div>
      </div>

      {activeTab === 'bookings' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 bg-slate-50 border-b flex justify-between items-center">
            <h3 className="font-semibold text-slate-700">All Bookings ({filteredBookings.length})</h3>
            <input 
              type="date" 
              value={filterDate} 
              onChange={(e) => setFilterDate(e.target.value)} 
              className="border rounded-md px-3 py-1 text-sm outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold tracking-wider border-b">
                <tr>
                  <th className="px-6 py-3">ID / Client</th>
                  <th className="px-6 py-3">Route</th>
                  <th className="px-6 py-3">Date / Slot</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Supervisor</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredBookings.length === 0 ? (
                  <tr><td colSpan={6} className="px-6 py-10 text-center text-slate-400 italic">No bookings found</td></tr>
                ) : (
                  filteredBookings.map(b => (
                    <tr key={b.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <p className="font-bold text-blue-600">{b.id}</p>
                        <p className="text-slate-600">{b.clientName}</p>
                        <p className="text-[10px] text-slate-400">{b.clientMobile}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="max-w-[150px] truncate" title={b.pickupAddress}><strong>From:</strong> {b.pickupAddress}</p>
                        <p className="max-w-[150px] truncate" title={b.deliveryAddress}><strong>To:</strong> {b.deliveryAddress}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p>{b.shiftingDate}</p>
                        <p className="text-xs text-slate-500">{b.timeSlot}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                          b.status === BookingStatus.FULLY_PAID ? 'bg-green-100 text-green-700' :
                          b.status === BookingStatus.CANCELLED ? 'bg-red-100 text-red-700' :
                          b.status === BookingStatus.IN_TRANSIT ? 'bg-blue-100 text-blue-700' :
                          'bg-slate-100 text-slate-600'
                        }`}>
                          {b.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {b.supervisor ? (
                          <p className="text-slate-700">{b.supervisor}</p>
                        ) : (
                          <select 
                            onChange={(e) => handleAssignSupervisor(b.id, e.target.value)}
                            className="bg-slate-100 text-[10px] p-1 rounded border outline-none"
                          >
                            <option value="">Unassigned</option>
                            {supervisors.map(s => <option key={s.mobile} value={s.mobile}>{s.name}</option>)}
                          </select>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button 
                          onClick={() => onDelete(b.id)}
                          className="text-red-400 hover:text-red-600 transition"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m4-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'supervisors' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1 bg-white p-6 rounded-xl border shadow-sm h-fit">
            <h3 className="font-bold text-slate-800 mb-4">Register Supervisor</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Name</label>
                <input 
                  type="text" value={newSup.name} onChange={(e) => setNewSup({...newSup, name: e.target.value})}
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Mobile</label>
                <input 
                  type="tel" value={newSup.mobile} onChange={(e) => setNewSup({...newSup, mobile: e.target.value})}
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Login Token</label>
                <input 
                  type="text" value={newSup.token} onChange={(e) => setNewSup({...newSup, token: e.target.value})}
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <button 
                onClick={() => {
                  onAddSupervisor(newSup);
                  setNewSup({ name: '', mobile: '', token: '' });
                }}
                className="w-full bg-blue-600 text-white py-2 rounded-lg font-bold hover:bg-blue-700 transition"
              >
                Add Supervisor
              </button>
            </div>
          </div>
          
          <div className="md:col-span-2 bg-white rounded-xl border shadow-sm overflow-hidden">
            <div className="p-4 bg-slate-50 border-b">
              <h3 className="font-semibold text-slate-700">Team Management</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold border-b">
                  <tr>
                    <th className="px-6 py-3">Name</th>
                    <th className="px-6 py-3">Mobile</th>
                    <th className="px-6 py-3">Token</th>
                    <th className="px-6 py-3">Active Tasks</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {supervisors.length === 0 ? (
                    <tr><td colSpan={4} className="px-6 py-10 text-center text-slate-400 italic">No supervisors registered</td></tr>
                  ) : (
                    supervisors.map(s => (
                      <tr key={s.mobile} className="hover:bg-slate-50">
                        <td className="px-6 py-4 font-bold">{s.name}</td>
                        <td className="px-6 py-4">{s.mobile}</td>
                        <td className="px-6 py-4"><code className="bg-slate-100 px-2 py-1 rounded">{s.token}</code></td>
                        <td className="px-6 py-4">
                          {bookings.filter(b => b.supervisorMobile === s.mobile).length} tasks
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'stats' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl border shadow-sm">
            <h3 className="font-bold text-slate-800 mb-6">Booking Status Distribution</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip cursor={{ fill: '#f8fafc' }} />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border shadow-sm">
            <h3 className="font-bold text-slate-800 mb-6">Key Metrics</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                <p className="text-xs text-blue-600 font-bold uppercase mb-1">Total Revenue</p>
                <p className="text-2xl font-bold text-slate-800">₹{bookings.reduce((sum, b) => sum + b.quote.total, 0).toLocaleString()}</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg border border-green-100">
                <p className="text-xs text-green-600 font-bold uppercase mb-1">Est. Profit</p>
                <p className="text-2xl font-bold text-slate-800">₹{bookings.reduce((sum, b) => sum + b.quote.profit, 0).toLocaleString()}</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                <p className="text-xs text-slate-500 font-bold uppercase mb-1">Total Bookings</p>
                <p className="text-2xl font-bold text-slate-800">{bookings.length}</p>
              </div>
              <div className="p-4 bg-indigo-50 rounded-lg border border-indigo-100">
                <p className="text-xs text-indigo-600 font-bold uppercase mb-1">Completion Rate</p>
                <p className="text-2xl font-bold text-slate-800">
                  {bookings.length > 0 ? ((bookings.filter(b => b.status === BookingStatus.FULLY_PAID).length / bookings.length) * 100).toFixed(0) : 0}%
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
