import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { Reservation } from '../types';

interface ReservationContextType {
  reservations: Reservation[];
  addReservation: (reservation: Omit<Reservation, 'id' | 'createdAt'>) => void;
  deleteReservation: (id: string) => void;
}

const ReservationContext = createContext<ReservationContextType | undefined>(undefined);

export function ReservationProvider({ children }: { children: ReactNode }) {
  const [reservations, setReservations] = useState<Reservation[]>(() => {
    const stored = localStorage.getItem('hotel-reservations');
    return stored ? JSON.parse(stored) : [];
  });

  const addReservation = useCallback(
    (data: Omit<Reservation, 'id' | 'createdAt'>) => {
      setReservations((prev) => {
        const newReservation: Reservation = {
          ...data,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
        };
        const updated = [...prev, newReservation];
        localStorage.setItem('hotel-reservations', JSON.stringify(updated));
        return updated;
      });
    },
    [],
  );

  const deleteReservation = useCallback(
    (id: string) => {
      setReservations((prev) => {
        const updated = prev.filter((r) => r.id !== id);
        localStorage.setItem('hotel-reservations', JSON.stringify(updated));
        return updated;
      });
    },
    [],
  );

  return (
    <ReservationContext.Provider value={{ reservations, addReservation, deleteReservation }}>
      {children}
    </ReservationContext.Provider>
  );
}

export function useReservations() {
  const context = useContext(ReservationContext);
  if (!context) {
    throw new Error('useReservations must be used within a ReservationProvider');
  }
  return context;
}
