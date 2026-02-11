import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ReservationProvider } from './context/ReservationContext';
import { DiningReservationProvider } from './context/DiningReservationContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import DiningReservationModal from './components/DiningReservationModal';
import LandingPage from './pages/LandingPage';
import AdminPage from './pages/AdminPage';

function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [diningOpen, setDiningOpen] = useState(false);
  const [selectedRestaurant, setSelectedRestaurant] = useState('');

  const handleReserveTable = (restaurant: string) => {
    setSelectedRestaurant(restaurant);
    setDiningOpen(true);
  };

  return (
    <ReservationProvider>
      <DiningReservationProvider>
        <BrowserRouter>
          <div className="min-h-screen flex flex-col">
            <Navbar onBookNow={() => setBookingOpen(true)} />
            <main className="flex-1">
              <Routes>
                <Route
                  path="/"
                  element={
                    <LandingPage
                      onBookNow={() => setBookingOpen(true)}
                      onReserveTable={handleReserveTable}
                    />
                  }
                />
                <Route path="/admin" element={<AdminPage />} />
              </Routes>
            </main>
            <Footer />
            <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
            <DiningReservationModal
              isOpen={diningOpen}
              onClose={() => setDiningOpen(false)}
              preselectedRestaurant={selectedRestaurant}
            />
          </div>
        </BrowserRouter>
      </DiningReservationProvider>
    </ReservationProvider>
  );
}

export default App;
