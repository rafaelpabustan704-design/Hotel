import { useState, useEffect, type FormEvent } from 'react';
import { X, User, Mail, Phone, MessageSquare, BedDouble, Users } from 'lucide-react';
import { useReservations } from '../context/ReservationContext';
import { BookingPickerCalendar } from './Calendar';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const roomTypes = ['Deluxe Room', 'Executive Suite', 'Presidential Suite'];

const inputClass =
  'w-full rounded-xl border border-hotel-200 bg-white px-4 py-3 text-sm text-hotel-900 placeholder:text-hotel-400 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 focus:outline-none transition-colors';

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const { reservations, addReservation } = useReservations();
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    roomType: roomTypes[0],
    guests: 1,
    specialRequests: '',
  });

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
          checkIn: '',
          checkOut: '',
          roomType: roomTypes[0],
          guests: 1,
          specialRequests: '',
        });
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: name === 'guests' ? Number(value) : value }));
  };

  const handleDateChange = (checkIn: string, checkOut: string) => {
    setForm((prev) => ({ ...prev, checkIn, checkOut }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.checkIn || !form.checkOut) return;
    addReservation(form);
    setSubmitted(true);
  };

  if (!isOpen) return null;

  const datesSelected = form.checkIn && form.checkOut;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-modal-overlay"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl animate-modal-content">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-hotel-100 bg-white/95 backdrop-blur-sm px-6 py-5 rounded-t-2xl">
          <div>
            <h2 className="font-serif text-2xl font-bold text-hotel-900">Book Your Stay</h2>
            <p className="text-sm text-hotel-500 mt-0.5">
              Pick your dates on the calendar, then fill in your details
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
              Reservation Confirmed!
            </h3>
            <p className="text-hotel-500 mb-8 max-w-md mx-auto leading-relaxed">
              Thank you for choosing Grand Horizon Hotel. A confirmation email will be sent to your
              inbox shortly.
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
          <form onSubmit={handleSubmit} className="p-6">
            {/* Calendar + Form side by side on larger screens */}
            <div className="grid lg:grid-cols-5 gap-6">
              {/* Calendar column */}
              <div className="lg:col-span-2 rounded-xl border border-hotel-100 bg-hotel-50/30 p-4">
                <BookingPickerCalendar
                  reservations={reservations}
                  checkIn={form.checkIn}
                  checkOut={form.checkOut}
                  onDateChange={handleDateChange}
                />
              </div>

              {/* Form fields column */}
              <div className="lg:col-span-3 space-y-4">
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

                {/* Phone & Room Type */}
                <div className="grid sm:grid-cols-2 gap-4">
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
                  <div>
                    <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-hotel-700">
                      <BedDouble className="h-4 w-4 text-hotel-400" />
                      Room Type
                    </label>
                    <select
                      name="roomType"
                      value={form.roomType}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      {roomTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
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
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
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
                    placeholder="Any special requirements..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {/* Date validation message */}
                {!datesSelected && (
                  <p className="text-xs text-gold-600 bg-gold-50 rounded-lg px-3 py-2 flex items-center gap-2">
                    <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Please select your check-in and check-out dates on the calendar
                  </p>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={!datesSelected}
                  className={`w-full rounded-xl py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-lg transition-all active:scale-[0.98] ${
                    datesSelected
                      ? 'bg-gold-600 shadow-gold-600/25 hover:bg-gold-700 hover:shadow-gold-700/30'
                      : 'bg-hotel-300 shadow-none cursor-not-allowed'
                  }`}
                >
                  Confirm Reservation
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
