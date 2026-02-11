import { useState, useEffect, useCallback } from 'react';
import { Award, Clock, Users, Gem, ChevronLeft, ChevronRight } from 'lucide-react';

const stats = [
  { icon: Award, label: 'Years of Excellence', value: '25+' },
  { icon: Users, label: 'Happy Guests', value: '50K+' },
  { icon: Clock, label: '24/7 Service', value: 'Always' },
  { icon: Gem, label: 'Luxury Rooms', value: '120' },
];

const aboutImages = [
  {
    src: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
    alt: 'Luxury hotel room with ocean view',
  },
  {
    src: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
    alt: 'Grand hotel lobby and entrance',
  },
  {
    src: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
    alt: 'Resort pool area at sunset',
  },
  {
    src: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80',
    alt: 'Beachfront hotel exterior',
  },
  {
    src: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80',
    alt: 'Hotel spa and relaxation area',
  },
];

export default function About() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = aboutImages.length;

  const goTo = useCallback(
    (index: number) => setCurrent(((index % total) + total) % total),
    [total],
  );

  const next = useCallback(() => goTo(current + 1), [current, goTo]);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next, paused]);

  return (
    <section id="about" className="scroll-mt-20 py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image carousel side */}
          <div className="relative pb-6 pr-6">
            <div
              className="relative rounded-2xl overflow-hidden shadow-2xl group/about"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              {/* Slides */}
              <div className="relative h-[500px]">
                {aboutImages.map((img, i) => (
                  <img
                    key={i}
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-in-out ${
                      i === current ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                    }`}
                  />
                ))}
              </div>

              {/* Prev / Next */}
              <button
                onClick={() => goTo(current - 1)}
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-all opacity-0 group-hover/about:opacity-100 hover:bg-white/40"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={next}
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-all opacity-0 group-hover/about:opacity-100 hover:bg-white/40"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              {/* Dots */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
                {aboutImages.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    className={`rounded-full transition-all duration-300 ${
                      i === current
                        ? 'w-7 h-2 bg-gold-400'
                        : 'w-2 h-2 bg-white/50 hover:bg-white/80'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Badge */}
            <div className="absolute bottom-0 right-0 rounded-2xl bg-gold-600 p-8 text-white shadow-xl hidden lg:block">
              <p className="text-4xl font-serif font-bold">25+</p>
              <p className="text-sm mt-1 text-gold-100">Years of Excellence</p>
            </div>
          </div>

          {/* Text side */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-600 mb-3">
              Welcome to Grand Horizon
            </p>
            <h2 className="font-serif text-4xl font-bold text-hotel-900 mb-6 leading-tight">
              A Legacy of Luxury &<br />Unmatched Hospitality
            </h2>
            <p className="text-hotel-600 leading-relaxed mb-6">
              Since 1999, Grand Horizon Hotel has been the epitome of refined luxury. Every detail,
              from our meticulously designed rooms to our world-class dining, is crafted to provide
              an unforgettable experience.
            </p>
            <p className="text-hotel-600 leading-relaxed mb-10">
              Our dedicated staff ensures that every moment of your stay surpasses expectations.
              Whether you're here for business or leisure, discover a sanctuary where elegance
              meets comfort.
            </p>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-start gap-4 rounded-xl bg-hotel-50 p-5 transition-shadow hover:shadow-md"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gold-100 text-gold-700">
                    <stat.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-hotel-900">{stat.value}</p>
                    <p className="text-sm text-hotel-500">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
