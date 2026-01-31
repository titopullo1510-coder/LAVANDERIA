
import React, { useState } from 'react';
import { User } from '../types';

interface Props {
  user: User;
  onClose: () => void;
  onLogout: () => void;
  onDelete: () => void;
  isAdmin?: boolean;
}

const ProfileModal: React.FC<Props> = ({ user, onClose, onLogout, onDelete, isAdmin }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(user.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      console.error('Errore durante la copia', err);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-slate-900/40 backdrop-blur-md p-0 sm:p-6 transition-all duration-300">
      <div className="animate-slide-up bg-white w-full max-w-md rounded-t-[3rem] sm:rounded-[3rem] p-8 sm:p-12 shadow-2xl relative">
        <button 
          onClick={onClose}
          className="absolute top-6 right-8 w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 active:bg-slate-200"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>

        <div className="text-center">
          <div className={`w-24 h-24 rounded-[2.5rem] mx-auto flex items-center justify-center mb-6 text-3xl font-black shadow-lg ${isAdmin ? 'bg-rose-50 text-rose-600' : 'bg-indigo-50 text-indigo-600'}`}>
            {user.firstName[0]}{user.lastName[0]}
          </div>
          <h3 className="text-3xl font-black text-slate-900 mb-1">{user.firstName} {user.lastName}</h3>
          <p className="text-slate-400 font-bold text-lg mb-10 tracking-wide">{user.phone}</p>
          
          <div className={`${isAdmin ? 'bg-rose-600' : 'bg-indigo-600'} p-10 rounded-[3rem] shadow-2xl shadow-indigo-100 mb-10 relative overflow-hidden group`}>
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:rotate-12 transition-transform">
              <svg width="80" height="80" viewBox="0 0 24 24" fill="currentColor"><path d="M2 6c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/></svg>
            </div>
            
            <p className="text-[11px] font-black text-indigo-200 uppercase mb-4 tracking-[0.25em] relative z-10">Il Suo Codice di Accesso</p>
            <span className="text-5xl font-black text-white tracking-[0.35em] font-mono relative z-10 block mb-6">{user.code}</span>
            
            <button 
              onClick={handleCopy}
              className={`
                relative z-10 w-full py-5 rounded-2xl font-black uppercase tracking-widest text-sm transition-all flex items-center justify-center gap-3
                ${copied ? 'bg-emerald-500 text-white' : 'bg-white/10 hover:bg-white/20 text-white border-2 border-white/20 active:scale-95'}
              `}
            >
              {copied ? (
                <>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                  Copiato!
                </>
              ) : (
                <>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></svg>
                  Copia Codice
                </>
              )}
            </button>
          </div>

          <div className="space-y-4">
            <button 
              onClick={onLogout}
              className="w-full py-5 bg-slate-900 text-white rounded-[2rem] font-bold text-lg active:scale-95 transition-transform"
            >
              Esci dall'Account
            </button>
            {!isAdmin && (
              <button 
                onClick={() => {
                  if(confirm("Sei sicuro di voler eliminare l'account? Tutte le prenotazioni andranno perse.")) {
                    onDelete();
                  }
                }}
                className="w-full py-3 text-rose-500 font-bold text-xs uppercase tracking-widest hover:text-rose-600"
              >
                Elimina Definitivamente
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;
