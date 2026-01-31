
// Servizio AI disattivato come richiesto.
// import { GoogleGenAI } from "@google/genai";
import { Booking, TimeSlot, User } from "../types";

export const getSmartResponse = async (
  message: string,
  history: { role: 'user' | 'model', text: string }[],
  context: {
    bookings: Booking[],
    slots: TimeSlot[],
    user: User,
    selectedDate: string
  }
) => {
  return "Il servizio di assistenza AI è stato disattivato.";
};
