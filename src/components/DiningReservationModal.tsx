import { useState, useEffect, type FormEvent } from 'react';
import { X, User, Mail, Phone, MessageSquare, Users, UtensilsCrossed, CalendarDays, Clock } from 'lucide-react';
import { useDiningReservations } from '../context/DiningReservationContext';

interface DiningReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedRestaurant?: string;
}

const restaurants = ['The Ocean Terrace', 'Sakura Garden', 'La Dolce Vita'];

const timeSlots = [
  '11:00', '11:30', '12:00', '12:30', '13:00', '13:30',
  '14:00', '18:00', '18:30', '19:00', '19:30', '20:00',
  '20:30', '21:00', '21:30', '22:00',
];

const inputClass =
  'w-full rounded-xl border border-hotel-200 bg-white px-4 py-3 text-sm text-hotel-900 placeholder:text-hotel-400 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 focus:outline-none transition-colors';

export default function DiningReservationModal({
  isOpen,
  onClose,
  preselectedRestaurant,
}: DiningReservationModalProps) {
  const { addDiningReservation } = useDiningReservations();
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    restaurant: preselectedRestaurant || restaurants[0],
    date: '',
    time: '19:00',
    guests: 2,
    specialRequests: '',
  });

  // Update restaurant when preselected changes
  useEffect(() => {
    if (preselectedRestaurant) {
      setForm((prev) => ({ ...prev, restaurant: preselectedRestaurant }));
    }
  }, [preselectedRestaurant]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Reset on close
  useEffect(() => {
    if (!isOpen) {
      const timer = setTimeout(() => {
        setSubmitted(false);
        setForm({
          fullName: '',
          email: '',
          phone: '',
          restaurant: preselectedRestaurant || restaurants[0],
          date: '',
          time: '19:00',
          guests: 2,
          specialRequests: '',
        });
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [isOpen, preselectedRestaurant]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: name === 'guests' ? Number(value) : value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.date || !form.time) return;
    addDiningReservation(form);
    setSubmitted(true);
  };

  if (!isOpen) return null;

  // Minimum date is today
  const _now = new Date();
  const todayStr = `${_now.getFullYear()}-${String(_now.getMonth() + 1).padStart(2, '0')}-${String(_now.getDate()).padStart(2, '0')}`;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-modal-overlay"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl animate-modal-content">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-hotel-100 bg-white/95 backdrop-blur-sm px-6 py-5 rounded-t-2xl">
          <div>
            <h2 className="font-serif text-2xl font-bold text-hotel-900">Reserve a Table</h2>
            <p className="text-sm text-hotel-500 mt-0.5">
              Book your dining experience at Grand Horizon
            </p>
          </div>
          <button
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-hotel-50 text-hotel-500 transition-colors hover:bg-hotel-100 hover:text-hotel-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {submitted ? (
          /* Success state */
          <div className="p-12 text-center">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-green-500">
              <svg
                className="h-10 w-10"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="font-serif text-2xl font-bold text-hotel-900 mb-3">
              Table Reserved!
            </h3>
            <p className="text-hotel-500 mb-8 max-w-md mx-auto leading-relaxed">
              Your table at <span className="font-semibold text-hotel-700">{form.restaurant}</span> has
              been confirmed. We look forward to welcoming you.
            </p>
            <button
              onClick={onClose}
              className="rounded-full bg-gold-600 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-gold-700"
            >
              Close
            </button>
          </div>
        ) : (
          /* Form */
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {/* Restaurant */}
            <div>
              <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-hotel-700">
                <UtensilsCrossed className="h-4 w-4 text-hotel-400" />
                Restaurant
              </label>
              <select
                name="restaurant"
                value={form.restaurant}
                onChange={handleChange}
                className={inputClass}
              >
                {restaurants.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>

            {/* Date & Time */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-hotel-700">
                  <CalendarDays className="h-4 w-4 text-hotel-400" />
                  Date
                </label>
                <input
                  type="date"
                  name="date"
                  required
                  min={todayStr}
                  value={form.date}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-hotel-700">
                  <Clock className="h-4 w-4 text-hotel-400" />
                  Time
                </label>
                <select
                  name="time"
                  value={form.time}
                  onChange={handleChange}
                  className={inputClass}
                >
                  {timeSlots.map((t) => (
                    <option key={t} value={t}>
                      {new Date(`2000-01-01T${t}`).toLocaleTimeString('en-US', {
                        hour: 'numeric',
                        minute: '2-digit',
                        hour12: true,
                      })}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Guests */}
            <div>
              <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-hotel-700">
                <Users className="h-4 w-4 text-hotel-400" />
                Guests
              </label>
              <select
                name="guests"
                value={form.guests}
                onChange={handleChange}
                className={inputClass}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'Guest' : 'Guests'}
                  </option>
                ))}
              </select>
            </div>

            {/* Name & Email */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-hotel-700">
                  <User className="h-4 w-4 text-hotel-400" />
                  Full Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-hotel-700">
                  <Mail className="h-4 w-4 text-hotel-400" />
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-hotel-700">
                <Phone className="h-4 w-4 text-hotel-400" />
                Phone
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={form.phone}
                onChange={handleChange}
                placeholder="+1 (555) 000-0000"
                className={inputClass}
              />
            </div>

            {/* Special Requests */}
            <div>
              <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-hotel-700">
                <MessageSquare className="h-4 w-4 text-hotel-400" />
                Special Requests{' '}
                <span className="text-hotel-400 font-normal">(optional)</span>
              </label>
              <textarea
                name="specialRequests"
                rows={2}
                value={form.specialRequests}
                onChange={handleChange}
                placeholder="Dietary requirements, seating preferences..."
                className={`${inputClass} resize-none`}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={!form.date}
              className={`w-full rounded-xl py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-lg transition-all active:scale-[0.98] ${
                form.date
                  ? 'bg-hotel-900 shadow-hotel-900/25 hover:bg-hotel-800 hover:shadow-hotel-800/30'
                  : 'bg-hotel-300 shadow-none cursor-not-allowed'
              }`}
            >
              Confirm Table Reservation
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
