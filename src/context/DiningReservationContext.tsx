import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { DiningReservation } from '../types';

interface DiningReservationContextType {
  diningReservations: DiningReservation[];
  addDiningReservation: (reservation: Omit<DiningReservation, 'id' | 'createdAt'>) => void;
  deleteDiningReservation: (id: string) => void;
}

const DiningReservationContext = createContext<DiningReservationContextType | undefined>(undefined);

export function DiningReservationProvider({ children }: { children: ReactNode }) {
  const [diningReservations, setDiningReservations] = useState<DiningReservation[]>(() => {
    const stored = localStorage.getItem('hotel-dining-reservations');
    return stored ? JSON.parse(stored) : [];
  });

  const addDiningReservation = useCallback(
    (data: Omit<DiningReservation, 'id' | 'createdAt'>) => {
      setDiningReservations((prev) => {
        const newReservation: DiningReservation = {
          ...data,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
        };
        const updated = [...prev, newReservation];
        localStorage.setItem('hotel-dining-reservations', JSON.stringify(updated));
        return updated;
      });
    },
    [],
  );

  const deleteDiningReservation = useCallback(
    (id: string) => {
      setDiningReservations((prev) => {
        const updated = prev.filter((r) => r.id !== id);
        localStorage.setItem('hotel-dining-reservations', JSON.stringify(updated));
        return updated;
      });
    },
    [],
  );

  return (
    <DiningReservationContext.Provider
      value={{ diningReservations, addDiningReservation, deleteDiningReservation }}
    >
      {children}
    </DiningReservationContext.Provider>
  );
}

export function useDiningReservations() {
  const context = useContext(DiningReservationContext);
  if (!context) {
    throw new Error('useDiningReservations must be used within a DiningReservationProvider');
  }
  return context;
}
