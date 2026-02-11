import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { DiningReservation } from '../types';

interface DiningReservationContextType {
  diningReservations: DiningReservation[];
  addDiningReservation: (reservation: Omit<DiningReservation, 'id' | 'createdAt'>) => void;
  deleteDiningReservation: (id: string) => void;
}

const DiningReservationContext = createContext<DiningReservationContextType | undefined>(undefined);

/* ---- Sample mock dining reservations ---- */
const MOCK_DINING: DiningReservation[] = [
  {
    id: 'dining-mock-1',
    fullName: 'Sophia Martinez',
    email: 'sophia.martinez@email.com',
    phone: '+1 (555) 234-5678',
    restaurant: 'The Ocean Terrace',
    date: '2026-02-12',
    time: '19:00',
    guests: 2,
    specialRequests: 'Window seat with ocean view please.',
    createdAt: '2026-02-09T10:30:00.000Z',
  },
  {
    id: 'dining-mock-2',
    fullName: 'James Anderson',
    email: 'james.anderson@email.com',
    phone: '+1 (555) 876-5432',
    restaurant: 'Sakura Garden',
    date: '2026-02-14',
    time: '18:30',
    guests: 4,
    specialRequests: 'Anniversary dinner — surprise dessert plate.',
    createdAt: '2026-02-10T14:15:00.000Z',
  },
  {
    id: 'dining-mock-3',
    fullName: 'Emily Chen',
    email: 'emily.chen@email.com',
    phone: '+1 (555) 321-9876',
    restaurant: 'La Dolce Vita',
    date: '2026-02-11',
    time: '12:00',
    guests: 3,
    specialRequests: 'One vegan guest, one gluten-free.',
    createdAt: '2026-02-08T09:00:00.000Z',
  },
];

export function DiningReservationProvider({ children }: { children: ReactNode }) {
  const [diningReservations, setDiningReservations] = useState<DiningReservation[]>(() => {
    const stored = localStorage.getItem('hotel-dining-reservations');
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed.length > 0 ? parsed : MOCK_DINING;
    }
    return MOCK_DINING;
  });

  const persist = (updated: DiningReservation[]) => {
    setDiningReservations(updated);
    localStorage.setItem('hotel-dining-reservations', JSON.stringify(updated));
  };

  const addDiningReservation = useCallback(
    (data: Omit<DiningReservation, 'id' | 'createdAt'>) => {
      const newReservation: DiningReservation = {
        ...data,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      };
      persist([...diningReservations, newReservation]);
    },
    [diningReservations],
  );

  const deleteDiningReservation = useCallback(
    (id: string) => {
      persist(diningReservations.filter((r) => r.id !== id));
    },
    [diningReservations],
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
