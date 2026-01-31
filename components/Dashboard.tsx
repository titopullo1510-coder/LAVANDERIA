
import React, { useState, useMemo } from 'react';
import { User, Booking, MachineType } from '../types';
import { TIME_SLOTS } from '../constants';
import SlotCard from './SlotCard';

interface Props {
  user: User;
  bookings: Booking[];
  onAddBooking: (date: string, slotIndex: number, type: MachineType) => void;
  onRemoveBooking: (id: string) => void;
  onOpenProfile: () => void;
  isAdmin?: boolean;
}

const Dashboard: React.FC<Props> = ({ user, bookings, onAddBooking, onRemoveBooking, onOpenProfile, isAdmin }) => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const changeDate = (offset: number) => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() + offset);
    setSelectedDate(d.toISOString().split('T')[0]);
  };

  const displayDateText = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    if (selectedDate === today) return "Oggi";
    const d = new Date(selectedDate);
    return d.toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' });
  }, [selectedDate]);

  const subDateText = useMemo(() => {
    const d = new Date(selectedDate);
    return d.toLocaleDateString('it-IT', { day: '2-digit', month: '2-digit', year: 'numeric' });
  }, [selectedDate]);

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-24 text-slate-900">
      <header className="glass-morphism sticky top-0 z-40 border-b border-slate-200/60 shadow-sm safe-area-top">
        <div className="px-5 py-4 flex justify-between items-center max-w-xl mx-auto">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-xl text-white shadow-md ${isAdmin ? 'bg-rose-600' : 'bg-indigo-600'}`}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M2 6c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/></svg>
            </div>
            <div>
              <h2 className="font-black text-xl leading-none uppercase tracking-tight">
                {isAdmin ? 'Admin Panel' : 'Lavanderia'}
              </h2>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <p className="text-[9px] font-black text-emerald-600 uppercase tracking-widest">Online</p>
              </div>
            </div>
          </div>
          <button 
            onClick={onOpenProfile}
            className={`h-11 px-4 bg-white rounded-2xl flex items-center justify-center border shadow-sm active:scale-95 transition-transform ${isAdmin ? 'border-rose-200' : 'border-slate-200'}`}
          >
            <span className={`text-xs font-black uppercase ${isAdmin ? 'text-rose-600' : 'text-indigo-600'}`}>
              {user.firstName[0]}{user.lastName[0]}
            </span>
          </button>
        </div>
      </header>

      <main className="max-w-xl mx-auto px-4 py-8">
        <div className="mb-10 flex items-center justify-between bg-white rounded-[2.5rem] p-2 shadow-xl shadow-slate-200/50 border border-white">
          <button 
            onClick={() => changeDate(-1)}
            className="w-14 h-14 bg-slate-50 rounded-[1.8rem] flex items-center justify-center text-slate-400 active:bg-slate-200 transition-colors"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
          <div className="text-center">
            <p className="text-lg font-black capitalize">{displayDateText}</p>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">{subDateText}</p>
          </div>
          <button 
            onClick={() => changeDate(1)}
            className="w-14 h-14 bg-slate-50 rounded-[1.8rem] flex items-center justify-center text-slate-400 active:bg-slate-200 transition-colors"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>

        <div className="space-y-12">
          {TIME_SLOTS.map((slot, idx) => {
            const washBookings = bookings.filter(b => b.date === selectedDate && b.slotIndex === idx && b.type === 'lavatrice');
            const dryBookings = bookings.filter(b => b.date === selectedDate && b.slotIndex === idx && b.type === 'asciugatrice');
            
            return (
              <div key={idx} className="relative">
                <div className="flex items-center gap-4 mb-5 px-1">
                  <span className="text-3xl font-black text-slate-800 tracking-tighter tabular-nums">{slot.label}</span>
                  <div className="h-0.5 bg-slate-200/60 flex-grow rounded-full"></div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    {washBookings.length > 0 ? washBookings.map(b => (
                      <SlotCard 
                        key={b.id}
                        type="lavatrice"
                        booking={b}
                        currentUserId={user.id}
                        onBook={() => onAddBooking(selectedDate, idx, 'lavatrice')}
                        onCancel={() => onRemoveBooking(b.id)}
                        isAdmin={isAdmin}
                      />
                    )) : (
                      <SlotCard 
                        type="lavatrice"
                        currentUserId={user.id}
                        onBook={() => onAddBooking(selectedDate, idx, 'lavatrice')}
                        onCancel={() => {}}
                        isAdmin={isAdmin}
                      />
                    )}
                  </div>
                  <div className="space-y-4">
                    {dryBookings.length > 0 ? dryBookings.map(b => (
                      <SlotCard 
                        key={b.id}
                        type="asciugatrice"
                        booking={b}
                        currentUserId={user.id}
                        onBook={() => onAddBooking(selectedDate, idx, 'asciugatrice')}
                        onCancel={() => onRemoveBooking(b.id)}
                        isAdmin={isAdmin}
                      />
                    )) : (
                      <SlotCard 
                        type="asciugatrice"
                        currentUserId={user.id}
                        onBook={() => onAddBooking(selectedDate, idx, 'asciugatrice')}
                        onCancel={() => {}}
                        isAdmin={isAdmin}
                      />
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
