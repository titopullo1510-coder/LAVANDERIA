
import React, { useState, useEffect, useCallback } from 'react';
import { ref, onValue, set, remove, push, get } from "firebase/database";
import { db } from './firebaseConfig';
import { User, Booking, MachineType } from './types';
import { STORAGE_KEYS, TIME_SLOTS } from './constants';
import AuthScreen from './components/AuthScreen';
import Dashboard from './components/Dashboard';
import ProfileModal from './components/ProfileModal';
import Notification from './components/Notification';

const ADMIN_USER: User = {
  id: 'admin-id-001',
  firstName: 'AMM',
  lastName: 'AROMATICI',
  phone: '0000000000',
  code: 'LAVAT'
};

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [showProfile, setShowProfile] = useState(false);
  const [notification, setNotification] = useState<{message: string, copyValue?: string} | null>(null);
  const [dbError, setDbError] = useState(false);

  // Caricamento dati in tempo reale da Firebase
  useEffect(() => {
    if (!db) {
      setDbError(true);
      setLoading(false);
      return;
    }

    const bookingsRef = ref(db, 'bookings');
    
    // Ascolta i cambiamenti delle prenotazioni in tempo reale
    const unsubscribeBookings = onValue(bookingsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        // Converte l'oggetto Firebase in array
        const bookingsArray = Object.values(data) as Booking[];
        setBookings(bookingsArray);
      } else {
        setBookings([]);
      }
      setLoading(false);
    });

    // Gestione persistenza login locale (solo per ricordare chi sono io su questo device)
    const activeCode = localStorage.getItem(STORAGE_KEYS.USER_CODE);
    if (activeCode) {
      if (activeCode === ADMIN_USER.code) {
        setUser(ADMIN_USER);
      } else {
        // Cerchiamo l'utente nel DB
        const usersRef = ref(db, 'users');
        get(usersRef).then((snapshot) => {
          if (snapshot.exists()) {
            const users = Object.values(snapshot.val()) as User[];
            const found = users.find(u => u.code === activeCode);
            if (found) setUser(found);
          }
        });
      }
    } else {
      setLoading(false);
    }

    return () => {
      unsubscribeBookings();
    };
  }, []);

  const handleLogin = async (code: string) => {
    const upperCode = code.toUpperCase();
    if (upperCode === ADMIN_USER.code) {
      setUser(ADMIN_USER);
      localStorage.setItem(STORAGE_KEYS.USER_CODE, ADMIN_USER.code);
      return true;
    }

    if (!db) return false;

    // Cerca utente nel DB Firebase
    try {
      const usersRef = ref(db, 'users');
      const snapshot = await get(usersRef);
      if (snapshot.exists()) {
        const users = Object.values(snapshot.val()) as User[];
        const found = users.find(u => u.code === upperCode);
        if (found) {
          setUser(found);
          localStorage.setItem(STORAGE_KEYS.USER_CODE, found.code);
          return true;
        }
      }
      return false;
    } catch (error) {
      console.error("Errore login", error);
      return false;
    }
  };

  const handleRegister = async (firstName: string, lastName: string, phone: string) => {
    if (!db) return;

    const newCode = Math.random().toString(36).substring(2, 7).toUpperCase();
    const newId = crypto.randomUUID();
    
    const newUser: User = {
      id: newId,
      firstName,
      lastName,
      phone,
      code: newCode
    };

    // Salva su Firebase
    await set(ref(db, 'users/' + newId), newUser);

    // Salva sessione locale
    localStorage.setItem(STORAGE_KEYS.USER_CODE, newCode);
    setUser(newUser);

    setNotification({
      message: `Benvenuto nella nostra comunità! È un piacere averla con noi. Ecco il Suo codice per i futuri accessi:`,
      copyValue: newCode
    });
  };

  const handleLogout = () => {
    localStorage.removeItem(STORAGE_KEYS.USER_CODE);
    setUser(null);
    setShowProfile(false);
  };

  const handleDeleteAccount = async () => {
    if (!user || user.code === ADMIN_USER.code || !db) return;
    
    // Rimuovi utente da Firebase
    await remove(ref(db, 'users/' + user.id));
    
    // Rimuovi prenotazioni dell'utente
    const userBookings = bookings.filter(b => b.userId === user.id);
    for (const booking of userBookings) {
      await remove(ref(db, 'bookings/' + booking.id));
    }
    
    handleLogout();
  };

  const addBooking = useCallback(async (date: string, slotIndex: number, type: MachineType) => {
    if (!user || !db) return;

    const isAdmin = user.code === ADMIN_USER.code;

    // Controllo conflitti (lato client per velocità, ideale sarebbe anche lato server rules)
    if (!isAdmin) {
      const hasConflict = bookings.some(b => 
        b.date === date && 
        b.slotIndex === slotIndex && 
        b.userId === user.id && 
        b.type !== type
      );

      if (hasConflict) {
        setNotification({
          message: "Per garantire a tutti l'uso del servizio, è possibile prenotare un solo macchinario per fascia oraria."
        });
        return;
      }

      const isTaken = bookings.some(b => 
        b.date === date && 
        b.slotIndex === slotIndex && 
        b.type === type
      );

      if (isTaken) {
        setNotification({
          message: "Siamo spiacenti, questo orario è stato appena occupato da un altro utente."
        });
        return;
      }
    }

    const bookingId = crypto.randomUUID();
    const newBooking: Booking = {
      id: bookingId,
      date,
      slotIndex,
      type,
      userId: user.id,
      userName: `${user.firstName} ${user.lastName}`,
      userPhone: user.phone
    };

    // Scrittura su Firebase
    await set(ref(db, 'bookings/' + bookingId), newBooking);
    
    // Non serve aggiornare lo stato locale manualmente, ci pensa onValue nell'useEffect!

  }, [user, bookings]);

  const removeBooking = useCallback(async (bookingId: string) => {
    if (!db) return;
    await remove(ref(db, 'bookings/' + bookingId));
  }, []);

  if (dbError) {
    return (
      <div className="fixed inset-0 bg-white flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-xl font-bold text-rose-600">Configurazione Mancante</h2>
        <p className="text-slate-600 mt-2">Per favore configura Firebase nel file firebaseConfig.ts per abilitare la sincronizzazione tra dispositivi.</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="fixed inset-0 bg-white flex flex-col items-center justify-center p-6 text-center">
        <div className="w-12 h-12 border-4 border-slate-100 border-t-indigo-600 rounded-full animate-spin mb-6"></div>
        <h2 className="text-xl font-bold tracking-tight text-slate-900">SMART LAUNDRY PRO</h2>
        <p className="text-slate-400 text-[10px] mt-2 font-bold uppercase tracking-widest">Connessione al Cloud...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {!user ? (
        <AuthScreen onLogin={handleLogin} onRegister={handleRegister} />
      ) : (
        <>
          <Dashboard 
            user={user} 
            bookings={bookings} 
            onAddBooking={addBooking} 
            onRemoveBooking={removeBooking}
            onOpenProfile={() => setShowProfile(true)}
            isAdmin={user.code === ADMIN_USER.code}
          />
          
          {showProfile && (
            <ProfileModal 
              user={user} 
              onClose={() => setShowProfile(false)} 
              onLogout={handleLogout}
              onDelete={handleDeleteAccount}
              isAdmin={user.code === ADMIN_USER.code}
            />
          )}

          {notification && (
            <Notification 
              message={notification.message} 
              copyValue={notification.copyValue}
              onClose={() => setNotification(null)} 
            />
          )}
        </>
      )}
    </div>
  );
};

export default App;
