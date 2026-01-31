
import React from 'react';
import { Booking, MachineType } from '../types';

interface Props {
  type: MachineType;
  booking?: Booking;
  currentUserId: string;
  onBook: () => void;
  onCancel: () => void;
  isAdmin?: boolean;
}

const SlotCard: React.FC<Props> = ({ type, booking, currentUserId, onBook, onCancel, isAdmin }) => {
  const isMine = booking?.userId === currentUserId;
  const isOccupied = !!booking;
  const canCancel = isMine || isAdmin;
  const themeColor = type === 'lavatrice' ? 'indigo' : 'sky';

  if (isOccupied) {
    return (
      <div className={`
        relative p-5 rounded-[2.2rem] border-2 flex flex-col justify-between min-h-[160px] transition-all
        ${isMine 
          ? `border-${themeColor}-500 bg-white shadow-xl shadow-${themeColor}-100` 
          : isAdmin ? 'border-rose-300 bg-rose-50/30' : 'border-slate-100 bg-slate-50/50'}
      `}>
        <div>
          <span className={`text-[9px] font-black uppercase tracking-widest mb-3 block text-${themeColor}-600`}>
            {type}
          </span>
          <p className="text-[14px] font-bold text-slate-900 truncate leading-tight">
            {booking.userName}
          </p>
          
          <a 
            href={`tel:${booking.userPhone}`} 
            className="flex items-center gap-1.5 text-[11px] font-bold text-indigo-500 mt-2 bg-white/80 px-2.5 py-1.5 rounded-xl border border-indigo-50 w-fit active:scale-95 transition-transform"
            onClick={(e) => e.stopPropagation()}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="shrink-0">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            {booking.userPhone}
          </a>
        </div>

        {canCancel ? (
          <button 
            onClick={onCancel}
            className={`w-full py-3 text-white text-[10px] font-black rounded-2xl uppercase tracking-widest active:scale-95 transition-transform ${isAdmin && !isMine ? 'bg-rose-600' : 'bg-rose-500'}`}
          >
            {isAdmin && !isMine ? 'Admin: Cancella' : 'Cancella'}
          </button>
        ) : (
          <div className="py-3 text-center text-[10px] font-black text-slate-300 uppercase tracking-widest">
            Occupato
          </div>
        )}
      </div>
    );
  }

  return (
    <button 
      onClick={onBook}
      className={`
        w-full p-5 rounded-[2.2rem] border-2 border-dashed border-slate-200 min-h-[160px] 
        flex flex-col items-center justify-center gap-3 hover:bg-white active:bg-slate-100 transition-all
        group
      `}
    >
      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-300 group-hover:bg-indigo-50 group-hover:text-indigo-400 transition-colors">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
      </div>
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest group-hover:text-indigo-600 transition-colors">
        {type}
      </p>
    </button>
  );
};

export default SlotCard;
