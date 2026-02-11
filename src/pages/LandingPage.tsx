import Hero from '../components/Hero';
import About from '../components/About';
import Rooms from '../components/Rooms';
import Dining from '../components/Dining';
import Availability from '../components/Availability';
import Amenities from '../components/Amenities';
import Contact from '../components/Contact';

interface LandingPageProps {
  onBookNow: () => void;
  onReserveTable: (restaurant: string) => void;
}

export default function LandingPage({ onBookNow, onReserveTable }: LandingPageProps) {
  return (
    <>
      <Hero onBookNow={onBookNow} />
      <About />
      <Rooms onBookNow={onBookNow} />
      <Dining onReserveTable={onReserveTable} />
      <Availability onBookNow={onBookNow} />
      <Amenities />
      <Contact />
    </>
  );
}
