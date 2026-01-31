
import React, { useEffect, useState } from 'react';

interface Props {
  message: string;
  onClose: () => void;
  copyValue?: string;
}

const Notification: React.FC<Props> = ({ message, onClose, copyValue }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Se c'è un valore da copiare, diamo più tempo all'utente (15 secondi invece di 6)
    const timer = setTimeout(onClose, copyValue ? 15000 : 8000);
    return () => clearTimeout(timer);
  }, [onClose, copyValue]);

  const handleCopy = async () => {
    if (copyValue) {
      try {
        await navigator.clipboard.writeText(copyValue);
        setCopied(true);
        setTimeout(() => setCopied(false), 3000);
      } catch (err) {
        console.error('Errore durante la copia', err);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center px-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="animate-slide-up bg-white text-slate-900 p-8 sm:p-12 rounded-[3rem] shadow-[0_25px_60px_rgba(0,0,0,0.4)] flex flex-col gap-6 border-4 border-indigo-500 w-full max-w-xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center text-2xl shadow-lg">
              ✨
            </div>
            <div>
              <p className="text-sm font-black uppercase tracking-[0.2em] text-indigo-600">Comunicazione Importante</p>
              <p className="text-lg font-bold text-slate-400">Gentile Utente</p>
            </div>
          </div>
          <button onClick={onClose} className="p-3 text-slate-300 hover:text-slate-900 transition-colors">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        
        <div className="flex-grow py-2">
          <p className="text-2xl sm:text-3xl font-bold leading-snug text-slate-900">
            {message}
          </p>
        </div>

        {copyValue && (
          <div className="bg-slate-50 p-6 rounded-[2rem] border-2 border-slate-100 flex flex-col items-center gap-4 shadow-inner">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Il Suo Codice Personale</p>
            <span className="text-5xl font-black text-indigo-600 tracking-[0.3em] font-mono">{copyValue}</span>
            
            <button 
              onClick={handleCopy}
              className={`
                mt-2 flex items-center gap-3 px-8 py-4 rounded-2xl font-black uppercase tracking-widest transition-all
                ${copied ? 'bg-emerald-500 text-white' : 'bg-slate-900 text-white active:scale-95 shadow-lg'}
              `}
            >
              {copied ? (
                <>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                  Copiato con successo
                </>
              ) : (
                <>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></svg>
                  Copia il Codice
                </>
              )}
            </button>
          </div>
        )}
        
        <div className="pt-4">
          <button 
            onClick={onClose}
            className="w-full py-5 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded-[1.8rem] text-sm font-black uppercase tracking-widest transition-colors"
          >
            Ho compreso, chiudi avviso
          </button>
        </div>
      </div>
    </div>
  );
};

export default Notification;
