export interface Reservation {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  roomType: string;
  guests: number;
  specialRequests: string;
  createdAt: string;
}

export interface Room {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  features: string[];
}

export interface DiningReservation {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  restaurant: string;
  date: string;
  time: string;
  guests: number;
  specialRequests: string;
  createdAt: string;
}
