import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { Reservation } from '../types';

interface ReservationContextType {
  reservations: Reservation[];
  addReservation: (reservation: Omit<Reservation, 'id' | 'createdAt'>) => void;
  deleteReservation: (id: string) => void;
}

const ReservationContext = createContext<ReservationContextType | undefined>(undefined);

/* ---- Sample mock reservations ---- */
const MOCK_RESERVATIONS: Reservation[] = [
  {
    id: 'mock-1',
    fullName: 'Sophia Martinez',
    email: 'sophia.martinez@email.com',
    phone: '+1 (555) 234-5678',
    checkIn: '2026-02-09',
    checkOut: '2026-02-14',
    roomType: 'Deluxe Room',
    guests: 2,
    specialRequests: 'Late check-in around 10 PM. Extra pillows please.',
    createdAt: '2026-02-01T10:30:00.000Z',
  },
  {
    id: 'mock-2',
    fullName: 'James Anderson',
    email: 'james.anderson@email.com',
    phone: '+1 (555) 876-5432',
    checkIn: '2026-02-10',
    checkOut: '2026-02-15',
    roomType: 'Executive Suite',
    guests: 3,
    specialRequests: 'Anniversary celebration — champagne and flowers in room.',
    createdAt: '2026-02-03T14:15:00.000Z',
  },
  {
    id: 'mock-3',
    fullName: 'Emily Chen',
    email: 'emily.chen@email.com',
    phone: '+1 (555) 321-9876',
    checkIn: '2026-02-11',
    checkOut: '2026-02-14',
    roomType: 'Presidential Suite',
    guests: 2,
    specialRequests: 'Airport pickup needed. Vegan meal options.',
    createdAt: '2026-01-28T09:00:00.000Z',
  },
  {
    id: 'mock-4',
    fullName: 'Robert Williams',
    email: 'robert.w@email.com',
    phone: '+1 (555) 654-3210',
    checkIn: '2026-02-08',
    checkOut: '2026-02-13',
    roomType: 'Deluxe Room',
    guests: 1,
    specialRequests: '',
    createdAt: '2026-02-05T16:45:00.000Z',
  },
  {
    id: 'mock-5',
    fullName: 'Isabella Johnson',
    email: 'isabella.j@email.com',
    phone: '+1 (555) 789-0123',
    checkIn: '2026-02-10',
    checkOut: '2026-02-13',
    roomType: 'Executive Suite',
    guests: 4,
    specialRequests: 'Adjoining rooms if possible. Two kids (ages 5 and 8).',
    createdAt: '2026-02-07T11:20:00.000Z',
  },
];

export function ReservationProvider({ children }: { children: ReactNode }) {
  const [reservations, setReservations] = useState<Reservation[]>(() => {
    const stored = localStorage.getItem('hotel-reservations');
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed.length > 0 ? parsed : MOCK_RESERVATIONS;
    }
    return MOCK_RESERVATIONS;
  });

  const persist = (updated: Reservation[]) => {
    setReservations(updated);
    localStorage.setItem('hotel-reservations', JSON.stringify(updated));
  };

  const addReservation = useCallback(
    (data: Omit<Reservation, 'id' | 'createdAt'>) => {
      const newReservation: Reservation = {
        ...data,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      };
      persist([...reservations, newReservation]);
    },
    [reservations],
  );

  const deleteReservation = useCallback(
    (id: string) => {
      persist(reservations.filter((r) => r.id !== id));
    },
    [reservations],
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
