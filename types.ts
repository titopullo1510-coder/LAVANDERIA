
export type MachineType = 'lavatrice' | 'asciugatrice';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  code: string;
}

export interface Booking {
  id: string;
  date: string; // ISO string YYYY-MM-DD
  slotIndex: number;
  type: MachineType;
  userId: string;
  userName: string;
  userPhone: string;
}

export interface TimeSlot {
  label: string;
  start: string;
  end: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
