import {
  Waves,
  Dumbbell,
  UtensilsCrossed,
  Car,
  Sparkles,
  Wifi,
  ShieldCheck,
  Briefcase,
} from 'lucide-react';

const amenities = [
  { icon: Waves, title: 'Infinity Pool', desc: 'Rooftop pool with breathtaking ocean views' },
  { icon: Dumbbell, title: 'Fitness Center', desc: 'State-of-the-art equipment, open 24/7' },
  { icon: UtensilsCrossed, title: 'Fine Dining', desc: 'Award-winning restaurant and bar' },
  { icon: Sparkles, title: 'Luxury Spa', desc: 'Rejuvenating treatments and wellness programs' },
  { icon: Car, title: 'Valet Parking', desc: 'Complimentary valet service for all guests' },
  { icon: Wifi, title: 'High-Speed WiFi', desc: 'Free premium internet throughout the hotel' },
  { icon: ShieldCheck, title: '24/7 Security', desc: 'Round-the-clock safety and surveillance' },
  { icon: Briefcase, title: 'Business Center', desc: 'Fully equipped meeting and conference rooms' },
];

export default function Amenities() {
  return (
    <section id="amenities" className="scroll-mt-20 relative py-24 overflow-hidden">
      {/* Background image */}
      <img
        src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2000&q=80"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-hotel-900/85 backdrop-blur-[2px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-400 mb-3">
            World-Class Facilities
          </p>
          <h2 className="font-serif text-4xl font-bold text-white mb-4">
            Hotel Amenities
          </h2>
          <p className="mx-auto max-w-2xl text-hotel-300 leading-relaxed">
            Immerse yourself in a world of luxury with our carefully curated amenities, designed to
            make every moment of your stay extraordinary.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {amenities.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl border border-white/10 bg-white/10 backdrop-blur-md p-8 text-center transition-all duration-300 hover:bg-white/20 hover:border-white/20 hover:shadow-xl hover:-translate-y-1"
            >
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-600/20 text-gold-400 transition-all duration-300 group-hover:bg-gold-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-gold-600/25">
                <item.icon className="h-7 w-7" />
              </div>
              <h3 className="font-serif text-lg font-bold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-hotel-300 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
