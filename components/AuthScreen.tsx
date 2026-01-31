import React, { useState } from 'react';

interface Props {
  onLogin: (code: string) => Promise<boolean>;
  onRegister: (firstName: string, lastName: string, phone: string) => void;
}

const AuthScreen: React.FC<Props> = ({ onLogin, onRegister }) => {
  const [mode, setMode] = useState<'choice' | 'login' | 'register'>('choice');
  const [loginCode, setLoginCode] = useState('');
  const [regData, setRegData] = useState({ firstName: '', lastName: '', phone: '' });
  const [error, setError] = useState('');

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await onLogin(loginCode);
    if (!success) {
      setError('Il codice inserito non è corretto');
    }
  };

  const validatePhone = (phone: string) => {
    // Rimuove spazi o caratteri non numerici
    const cleanPhone = phone.replace(/\D/g, '');
    // Verifica che inizi con 3 e sia lungo 10 cifre (standard cellulari italiani)
    const phoneRegex = /^3\d{9}$/;
    return phoneRegex.test(cleanPhone);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!regData.firstName.trim() || !regData.lastName.trim()) {
      setError('Per favore, inserisca nome e cognome');
      return;
    }

    if (!validatePhone(regData.phone)) {
      setError('Il numero di cellulare non è corretto. Deve avere 10 cifre e iniziare con 3 (es: 333 1234567)');
      return;
    }

    onRegister(regData.firstName.trim(), regData.lastName.trim(), regData.phone.replace(/\D/g, ''));
  };

  return (
    <div className="min-h-screen bg-white p-6 flex flex-col items-center justify-center">
      <div className="w-full max-w-sm space-y-8">
        <div className="text-center">
          <div className="w-20 h-20 bg-indigo-600 rounded-3xl mx-auto flex items-center justify-center text-white shadow-2xl rotate-3 mb-8">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M2 6c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/></svg>
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase leading-none">PRENOTAZIONE<br/>LAVANDERIA</h1>
          <p className="text-slate-400 font-bold mt-4 uppercase tracking-widest text-[11px] bg-slate-50 inline-block px-4 py-1 rounded-full">Piazzetta degli Aromatici</p>
        </div>

        {mode === 'choice' && (
          <div className="space-y-4 pt-4">
            <button 
              onClick={() => setMode('login')}
              className="w-full py-5 bg-slate-900 text-white rounded-[2rem] font-bold text-lg shadow-xl active:scale-95 transition-transform flex items-center justify-center gap-3"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>
              Accedi con Codice
            </button>
            <button 
              onClick={() => setMode('register')}
              className="w-full py-5 bg-white text-indigo-600 border-2 border-indigo-100 rounded-[2rem] font-bold text-lg active:scale-95 transition-transform flex items-center justify-center gap-3"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>
              Nuovo Account
            </button>
          </div>
        )}

        {mode === 'login' && (
          <form onSubmit={handleLoginSubmit} className="space-y-4 animate-slide-up">
            <div className="bg-slate-50 p-6 rounded-[2.5rem] border-2 border-slate-100 focus-within:border-indigo-400 transition-colors">
              <label className="block text-center text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Inserisca il Suo codice personale</label>
              <input 
                autoFocus
                required
                value={loginCode}
                onChange={(e) => {
                  setLoginCode(e.target.value);
                  setError('');
                }}
                placeholder="A1B2C" 
                className="w-full bg-transparent outline-none text-center font-black text-4xl uppercase tracking-widest text-slate-900 placeholder-slate-200"
              />
            </div>
            {error && (
              <div className="bg-rose-50 border border-rose-100 p-4 rounded-2xl animate-pulse">
                <p className="text-center text-rose-600 font-bold text-sm uppercase tracking-wide">{error}</p>
              </div>
            )}
            <button type="submit" className="w-full py-5 bg-indigo-600 text-white rounded-[2rem] font-bold text-lg shadow-lg active:scale-95 transition-transform">Entra</button>
            <button type="button" onClick={() => { setMode('choice'); setError(''); }} className="w-full text-slate-400 font-bold py-2 text-sm uppercase tracking-widest">Indietro</button>
          </form>
        )}

        {mode === 'register' && (
          <div className="animate-slide-up">
            
            {/* BOX INFORMATIVO IMPORTANTE */}
            <div className="bg-amber-50 border-2 border-amber-100 p-5 rounded-[1.5rem] mb-6 relative">
              <div className="flex gap-3 mb-2 items-center">
                <div className="text-amber-500 shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                </div>
                <h3 className="font-black text-amber-600 uppercase tracking-widest text-[10px]">Informazioni Importanti</h3>
              </div>
              <ul className="space-y-3 text-[11px] font-medium text-slate-600 leading-relaxed">
                <li className="flex gap-2">
                  <span className="text-amber-500 font-bold">•</span>
                  <span>
                    <strong className="text-slate-800">Numero di Telefono:</strong> Deve essere corretto. Sarà visibile agli altri condomini <u>solo</u> per contattarti in caso di bucato dimenticato oltre l'orario prenotato.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-amber-500 font-bold">•</span>
                  <span>
                    <strong className="text-slate-800">Regole:</strong>
                    <br/>- Non prenotare Lavatrice e Asciugatrice nello stesso orario.
                    <br/>- Vietate prenotazioni multiple seriali nelle settimane successive.
                  </span>
                </li>
              </ul>
            </div>

            <form onSubmit={handleRegisterSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <input 
                  required 
                  placeholder="Il Suo Nome" 
                  className="w-full py-4 px-6 bg-slate-50 rounded-2xl outline-none font-bold text-slate-900 border-2 border-transparent focus:border-indigo-100 transition-all placeholder:font-medium placeholder:text-slate-400"
                  value={regData.firstName}
                  onChange={(e) => setRegData({...regData, firstName: e.target.value})}
                />
                <input 
                  required 
                  placeholder="Cognome" 
                  className="w-full py-4 px-6 bg-slate-50 rounded-2xl outline-none font-bold text-slate-900 border-2 border-transparent focus:border-indigo-100 transition-all placeholder:font-medium placeholder:text-slate-400"
                  value={regData.lastName}
                  onChange={(e) => setRegData({...regData, lastName: e.target.value})}
                />
              </div>
              <div className="relative">
                <input 
                  required 
                  type="tel" 
                  inputMode="numeric"
                  placeholder="Cellulare (es. 333...)" 
                  className="w-full py-4 px-6 bg-slate-50 rounded-2xl outline-none font-bold text-slate-900 border-2 border-transparent focus:border-indigo-100 transition-all placeholder:font-medium placeholder:text-slate-400"
                  value={regData.phone}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, '');
                    if (val.length <= 10) {
                      setRegData({...regData, phone: val});
                      setError('');
                    }
                  }}
                />
              </div>
              {error && (
                <div className="bg-rose-50 border border-rose-100 p-4 rounded-2xl">
                  <p className="text-center text-rose-600 font-bold text-xs uppercase leading-tight tracking-wide">{error}</p>
                </div>
              )}
              <button type="submit" className="w-full py-5 bg-indigo-600 text-white rounded-[2rem] font-bold text-lg shadow-lg active:scale-95 transition-transform mt-4">
                Crea Account
              </button>
              <button type="button" onClick={() => { setMode('choice'); setError(''); }} className="w-full text-slate-400 font-bold py-2 text-sm uppercase tracking-widest">Indietro</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthScreen;