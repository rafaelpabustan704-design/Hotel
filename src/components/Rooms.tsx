import { useState, useCallback, useEffect } from 'react';
import {
  Wifi, Coffee, Tv, Bath, Users, Maximize, X, ChevronLeft, ChevronRight,
  BedDouble, Ruler, Eye, Snowflake, ShowerHead, ConciergeBell, Check,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  wifi: Wifi,
  coffee: Coffee,
  tv: Tv,
  bath: Bath,
  guests: Users,
  size: Maximize,
};

const featureLabels: Record<string, string> = {
  wifi: 'WiFi',
  coffee: 'Coffee',
  tv: 'TV',
  bath: 'Bath',
  guests: 'Family',
  size: 'Spacious',
};

interface RoomDetail {
  id: number;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  price: number;
  images: string[];
  features: string[];
  specs: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }[];
  inclusions: string[];
}

const rooms: RoomDetail[] = [
  {
    id: 1,
    name: 'Deluxe Room',
    tagline: 'Classic Elegance, Modern Comfort',
    description:
      'Elegant comfort with a king-size bed, city views, and premium amenities for the discerning traveler.',
    longDescription:
      'Our Deluxe Room offers the perfect blend of classic elegance and modern comfort. Featuring floor-to-ceiling windows with stunning city views, a plush king-size bed with premium Egyptian cotton linens, and a marble-clad bathroom with rain shower. The room is equipped with a Nespresso machine, a 55-inch smart TV, and high-speed WiFi.',
    price: 199,
    images: [
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80',
    ],
    features: ['wifi', 'coffee', 'tv', 'bath'],
    specs: [
      { icon: BedDouble, label: 'Bed', value: 'King Size' },
      { icon: Ruler, label: 'Size', value: '35 m²' },
      { icon: Eye, label: 'View', value: 'City View' },
      { icon: Users, label: 'Capacity', value: '2 Guests' },
    ],
    inclusions: [
      'Daily breakfast buffet',
      'Welcome drink on arrival',
      'High-speed WiFi',
      'Daily housekeeping',
      'Access to fitness center',
      'In-room safe & minibar',
    ],
  },
  {
    id: 2,
    name: 'Executive Suite',
    tagline: 'Elevated Luxury, Panoramic Views',
    description:
      'Spacious luxury with a separate living area, panoramic views, and exclusive lounge access.',
    longDescription:
      'The Executive Suite redefines luxury living with a spacious separate lounge area, a private bedroom with a premium king-size bed, and floor-to-ceiling panoramic windows offering breathtaking views. Enjoy exclusive access to our Executive Lounge with complimentary evening cocktails, a marble bathroom with soaking tub and rain shower, and a fully-stocked premium minibar.',
    price: 349,
    images: [
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?auto=format&fit=crop&w=900&q=80',
    ],
    features: ['wifi', 'coffee', 'tv', 'bath', 'guests'],
    specs: [
      { icon: BedDouble, label: 'Bed', value: 'King Size' },
      { icon: Ruler, label: 'Size', value: '60 m²' },
      { icon: Eye, label: 'View', value: 'Panoramic' },
      { icon: Users, label: 'Capacity', value: '3 Guests' },
    ],
    inclusions: [
      'Daily breakfast buffet',
      'Executive Lounge access',
      'Evening cocktails & canapés',
      'Nespresso machine & premium minibar',
      'Complimentary pressing service',
      'Late checkout (subject to availability)',
      'Soaking tub & rain shower',
      'Turndown service',
    ],
  },
  {
    id: 3,
    name: 'Presidential Suite',
    tagline: 'The Pinnacle of Opulence',
    description:
      'The pinnacle of opulence featuring a private terrace, butler service, and bespoke furnishings.',
    longDescription:
      'Our Presidential Suite is the ultimate expression of luxury. Spanning an impressive 120 m², it features a grand living room, a private dining area for six, a master bedroom with a handcrafted canopy bed, and a sprawling private terrace with a jacuzzi. Enjoy dedicated 24-hour butler service, a Bose surround sound system, a walk-in wardrobe, and a marble bathroom with both a freestanding tub and a glass-enclosed rain shower.',
    price: 599,
    images: [
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80',
    ],
    features: ['wifi', 'coffee', 'tv', 'bath', 'guests', 'size'],
    specs: [
      { icon: BedDouble, label: 'Bed', value: 'Canopy King' },
      { icon: Ruler, label: 'Size', value: '120 m²' },
      { icon: Eye, label: 'View', value: 'Ocean & City' },
      { icon: Users, label: 'Capacity', value: '4 Guests' },
    ],
    inclusions: [
      '24-hour dedicated butler service',
      'Daily breakfast in-suite or restaurant',
      'Airport limousine transfer',
      'Private terrace with jacuzzi',
      'Premium bar & Champagne selection',
      'Complimentary spa treatment (60 min)',
      'Bose surround sound system',
      'Walk-in wardrobe & pressing service',
      'Priority restaurant reservations',
      'Late checkout guaranteed',
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Room Detail Modal                                                  */
/* ------------------------------------------------------------------ */

interface RoomModalProps {
  room: RoomDetail;
  onClose: () => void;
  onBookNow: () => void;
}

function RoomModal({ room, onClose, onBookNow }: RoomModalProps) {
  const [currentImg, setCurrentImg] = useState(0);
  const total = room.images.length;

  const goTo = useCallback(
    (i: number) => setCurrentImg(((i % total) + total) % total),
    [total],
  );

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goTo(currentImg - 1);
      if (e.key === 'ArrowRight') goTo(currentImg + 1);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose, currentImg, goTo]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-modal-overlay" onClick={onClose} />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl animate-modal-content">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-hotel-600 shadow-md backdrop-blur-sm transition-colors hover:bg-white hover:text-hotel-900"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid lg:grid-cols-2">
          {/* ---- Left: Photo gallery ---- */}
          <div className="relative bg-hotel-900">
            {/* Main image */}
            <div className="relative h-[300px] sm:h-[400px] lg:h-full lg:min-h-[600px]">
              {room.images.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`${room.name} - Photo ${i + 1}`}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ${
                    i === currentImg ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ))}

              {/* Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/10" />

              {/* Nav arrows */}
              <button
                onClick={() => goTo(currentImg - 1)}
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-all hover:bg-white/40"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => goTo(currentImg + 1)}
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-all hover:bg-white/40"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              {/* Counter */}
              <span className="absolute top-4 left-4 rounded-full bg-black/40 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                {currentImg + 1} / {total}
              </span>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-1 p-2 bg-hotel-900">
              {room.images.map((src, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`relative flex-1 h-16 sm:h-20 overflow-hidden rounded-lg transition-all ${
                    i === currentImg
                      ? 'ring-2 ring-gold-400 opacity-100'
                      : 'opacity-50 hover:opacity-80'
                  }`}
                >
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* ---- Right: Details ---- */}
          <div className="p-6 sm:p-8 lg:p-10 overflow-y-auto lg:max-h-[90vh]">
            {/* Header */}
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 mb-1">
                {room.tagline}
              </p>
              <h2 className="font-serif text-3xl font-bold text-hotel-900 mb-2">
                {room.name}
              </h2>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-gold-600">${room.price}</span>
                <span className="text-sm text-hotel-400">/night</span>
              </div>
            </div>

            {/* Specs grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              {room.specs.map((spec) => (
                <div key={spec.label} className="rounded-xl bg-hotel-50 p-3 text-center">
                  <spec.icon className="h-5 w-5 mx-auto text-gold-600 mb-1" />
                  <p className="text-[10px] uppercase tracking-wider text-hotel-400 font-medium">{spec.label}</p>
                  <p className="text-sm font-bold text-hotel-900">{spec.value}</p>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-hotel-900 mb-2">About This Room</h4>
              <p className="text-sm text-hotel-500 leading-relaxed">
                {room.longDescription}
              </p>
            </div>

            {/* Features */}
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-hotel-900 mb-3">Room Features</h4>
              <div className="flex flex-wrap gap-2">
                {room.features.map((feature) => {
                  const Icon = iconMap[feature];
                  return (
                    <div
                      key={feature}
                      className="flex items-center gap-1.5 rounded-full bg-hotel-50 px-3 py-1.5 text-hotel-600"
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span className="text-xs font-medium">{featureLabels[feature]}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* What's included */}
            <div className="mb-8">
              <h4 className="text-sm font-semibold text-hotel-900 mb-3">What's Included</h4>
              <div className="grid sm:grid-cols-2 gap-x-4 gap-y-2">
                {room.inclusions.map((item) => (
                  <div key={item} className="flex items-start gap-2">
                    <Check className="h-4 w-4 mt-0.5 shrink-0 text-green-500" />
                    <span className="text-sm text-hotel-600">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={() => {
                onClose();
                onBookNow();
              }}
              className="w-full rounded-xl bg-gold-600 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-gold-600/25 transition-all hover:bg-gold-700 hover:shadow-gold-700/30 active:scale-[0.98]"
            >
              Book This Room — ${room.price}/night
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Rooms Section                                                      */
/* ------------------------------------------------------------------ */

interface RoomsProps {
  onBookNow: () => void;
}

export default function Rooms({ onBookNow }: RoomsProps) {
  const [selectedRoom, setSelectedRoom] = useState<RoomDetail | null>(null);

  return (
    <section id="rooms" className="scroll-mt-20 py-24 bg-hotel-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-600 mb-3">
            Accommodations
          </p>
          <h2 className="font-serif text-4xl font-bold text-hotel-900 mb-4">
            Our Signature Rooms
          </h2>
          <p className="mx-auto max-w-2xl text-hotel-500 leading-relaxed">
            Each room is a sanctuary of comfort, thoughtfully designed with premium materials and
            modern amenities to ensure a memorable stay.
          </p>
        </div>

        {/* Room cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <div
              key={room.id}
              className="group flex flex-col rounded-2xl bg-white shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
              onClick={() => setSelectedRoom(room)}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={room.images[0]}
                  alt={room.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                <div className="absolute top-4 right-4 rounded-full bg-white/95 backdrop-blur-sm px-4 py-1.5 text-sm font-bold text-hotel-900 shadow-md">
                  ${room.price}<span className="text-hotel-400 font-normal">/night</span>
                </div>
                {/* View details hint */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition-all duration-300">
                  <span className="rounded-full bg-white/90 px-5 py-2 text-sm font-semibold text-hotel-900 shadow-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    View Details
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col flex-1 p-6">
                <h3 className="font-serif text-xl font-bold text-hotel-900 mb-1">{room.name}</h3>
                <p className="text-xs text-gold-600 font-medium mb-3">{room.tagline}</p>
                <p className="text-sm text-hotel-500 leading-relaxed mb-5">{room.description}</p>

                {/* Features */}
                <div className="flex flex-wrap items-center gap-2 mb-6">
                  {room.features.map((feature) => {
                    const Icon = iconMap[feature];
                    return (
                      <div
                        key={feature}
                        className="flex items-center gap-1.5 rounded-full bg-hotel-50 px-3 py-1.5 text-hotel-600"
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span className="text-xs font-medium">{featureLabels[feature]}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-auto">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onBookNow();
                    }}
                    className="w-full rounded-xl bg-hotel-900 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-gold-600 active:scale-[0.98]"
                  >
                    Book This Room
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Room detail modal */}
      {selectedRoom && (
        <RoomModal
          room={selectedRoom}
          onClose={() => setSelectedRoom(null)}
          onBookNow={onBookNow}
        />
      )}
    </section>
  );
}
