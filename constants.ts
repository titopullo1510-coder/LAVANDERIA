
import { TimeSlot } from './types';

export const TIME_SLOTS: TimeSlot[] = [
  { label: "06:30 - 08:00", start: "06:30", end: "08:00" },
  { label: "08:00 - 09:30", start: "08:00", end: "09:30" },
  { label: "09:30 - 11:00", start: "09:30", end: "11:00" },
  { label: "11:00 - 12:30", start: "11:00", end: "12:30" },
  { label: "12:30 - 14:00", start: "12:30", end: "14:00" },
  { label: "14:00 - 15:30", start: "14:00", end: "15:30" },
  { label: "15:30 - 17:00", start: "15:30", end: "17:00" },
  { label: "17:00 - 18:30", start: "17:00", end: "18:30" },
  { label: "18:30 - 20:00", start: "18:30", end: "20:00" },
  { label: "20:00 - 21:30", start: "20:00", end: "21:30" },
  { label: "21:30 - 23:00", start: "21:30", end: "23:00" },
  { label: "23:00 - 00:30", start: "23:00", end: "00:30" }
];

export const STORAGE_KEYS = {
  USER_CODE: 'laundry_v2_user_code',
  USERS: 'laundry_v2_users',
  BOOKINGS: 'laundry_v2_bookings'
};
