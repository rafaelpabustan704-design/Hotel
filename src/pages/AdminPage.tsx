import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Trash2,
  Search,
  CalendarDays,
  Users,
  BedDouble,
  Mail,
  Phone,
  ClipboardList,
  ChevronDown,
  ChevronUp,
  LayoutList,
  CalendarRange,
  Filter,
  ArrowUpDown,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  UtensilsCrossed,
  Clock,
  X,
} from 'lucide-react';
import { useReservations } from '../context/ReservationContext';
import { useDiningReservations } from '../context/DiningReservationContext';
import { AdminCalendar } from '../components/Calendar';

type AdminTab = 'rooms' | 'dining';
type ViewMode = 'list' | 'calendar';
type StatusFilter = 'all' | 'upcoming' | 'current' | 'past';
type SortBy = 'newest' | 'oldest' | 'checkIn-asc' | 'checkIn-desc' | 'name-asc' | 'guests-desc';

const roomTypes = ['All Rooms', 'Deluxe Room', 'Executive Suite', 'Presidential Suite'];
const _now = new Date();
const todayStr = `${_now.getFullYear()}-${String(_now.getMonth() + 1).padStart(2, '0')}-${String(_now.getDate()).padStart(2, '0')}`;

/* Total inventory per room type */
const ROOM_INVENTORY = [
  { name: 'Deluxe Room',        total: 10, dot: 'bg-blue-500',   bar: 'bg-blue-500' },
  { name: 'Executive Suite',    total: 5,  dot: 'bg-purple-500', bar: 'bg-purple-500' },
  { name: 'Presidential Suite', total: 2,  dot: 'bg-amber-500',  bar: 'bg-amber-500' },
];

export default function AdminPage() {
  const { reservations, deleteReservation } = useReservations();
  const { diningReservations, deleteDiningReservation } = useDiningReservations();
  const [adminTab, setAdminTab] = useState<AdminTab>('rooms');
  const [search, setSearch] = useState('');
  const [diningSearch, setDiningSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [diningExpandedId, setDiningExpandedId] = useState<string | null>(null);
  const [view, setView] = useState<ViewMode>('calendar');

  // Filters
  const [roomFilter, setRoomFilter] = useState('All Rooms');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [sortBy, setSortBy] = useState<SortBy>('newest');
  const [showFilters, setShowFilters] = useState(false);

  const hasActiveFilters = roomFilter !== 'All Rooms' || statusFilter !== 'all' || sortBy !== 'newest';

  /* Real-time room availability for today */
  const availability = useMemo(() => {
    return ROOM_INVENTORY.map((room) => {
      const booked = reservations.filter(
        (r) => r.roomType === room.name && r.checkIn <= todayStr && r.checkOut > todayStr
      ).length;
      const available = Math.max(0, room.total - booked);
      return { ...room, booked, available };
    });
  }, [reservations]);

  const totalRooms = ROOM_INVENTORY.reduce((sum, r) => sum + r.total, 0);
  const totalAvailable = availability.reduce((sum, r) => sum + r.available, 0);
  const totalBooked = totalRooms - totalAvailable;

  const clearFilters = () => {
    setRoomFilter('All Rooms');
    setStatusFilter('all');
    setSortBy('newest');
    setSearch('');
  };

  const filtered = useMemo(() => {
    let result = [...reservations];

    // Text search
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (r) =>
          r.fullName.toLowerCase().includes(q) ||
          r.email.toLowerCase().includes(q) ||
          r.roomType.toLowerCase().includes(q) ||
          r.phone.toLowerCase().includes(q),
      );
    }

    // Room type
    if (roomFilter !== 'All Rooms') {
      result = result.filter((r) => r.roomType === roomFilter);
    }

    // Status
    if (statusFilter !== 'all') {
      result = result.filter((r) => {
        if (statusFilter === 'upcoming') return r.checkIn > todayStr;
        if (statusFilter === 'current') return r.checkIn <= todayStr && r.checkOut > todayStr;
        if (statusFilter === 'past') return r.checkOut <= todayStr;
        return true;
      });
    }

    // Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'oldest':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case 'checkIn-asc':
          return a.checkIn.localeCompare(b.checkIn);
        case 'checkIn-desc':
          return b.checkIn.localeCompare(a.checkIn);
        case 'name-asc':
          return a.fullName.localeCompare(b.fullName);
        case 'guests-desc':
          return b.guests - a.guests;
        default:
          return 0;
      }
    });

    return result;
  }, [reservations, search, roomFilter, statusFilter, sortBy]);

  const filteredDining = useMemo(() => {
    let result = [...diningReservations];
    if (diningSearch) {
      const q = diningSearch.toLowerCase();
      result = result.filter(
        (r) =>
          r.fullName.toLowerCase().includes(q) ||
          r.email.toLowerCase().includes(q) ||
          r.phone.toLowerCase().includes(q) ||
          r.restaurant.toLowerCase().includes(q),
      );
    }
    result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return result;
  }, [diningReservations, diningSearch]);

  const formatDate = (dateStr: string) => {
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatTime = (timeStr: string) => {
    return new Date(`2000-01-01T${timeStr}`).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  const getDiningStatusBadge = (date: string) => {
    if (date > todayStr)
      return <span className="inline-flex items-center rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700">Upcoming</span>;
    if (date === todayStr)
      return <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-semibold text-green-700">Today</span>;
    return <span className="inline-flex items-center rounded-full bg-hotel-100 px-2 py-0.5 text-[10px] font-semibold text-hotel-500">Past</span>;
  };

  const getStatusBadge = (checkIn: string, checkOut: string) => {
    if (checkIn > todayStr)
      return <span className="inline-flex items-center rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700">Upcoming</span>;
    if (checkIn <= todayStr && checkOut > todayStr)
      return <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-semibold text-green-700">Current</span>;
    return <span className="inline-flex items-center rounded-full bg-hotel-100 px-2 py-0.5 text-[10px] font-semibold text-hotel-500">Past</span>;
  };

  return (
    <div className="min-h-screen bg-hotel-50 pt-24 pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Back button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-hotel-500 hover:text-hotel-900 transition-colors mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="font-serif text-3xl font-bold text-hotel-900">Reservation Management</h1>
            <p className="text-hotel-500 mt-1">View and manage all guest reservations</p>
          </div>
          {/* View toggle (only for rooms tab) */}
          {adminTab === 'rooms' && (
            <div className="flex items-center rounded-xl bg-white border border-hotel-200 p-1 shadow-sm">
              <button
                onClick={() => setView('calendar')}
                className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                  view === 'calendar'
                    ? 'bg-hotel-900 text-white shadow-sm'
                    : 'text-hotel-500 hover:text-hotel-700'
                }`}
              >
                <CalendarRange className="h-4 w-4" />
                Calendar
              </button>
              <button
                onClick={() => setView('list')}
                className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                  view === 'list'
                    ? 'bg-hotel-900 text-white shadow-sm'
                    : 'text-hotel-500 hover:text-hotel-700'
                }`}
              >
                <LayoutList className="h-4 w-4" />
                List
              </button>
            </div>
          )}
        </div>

        {/* Admin Tabs: Rooms | Dining */}
        <div className="flex items-center gap-2 mb-8">
          <button
            onClick={() => setAdminTab('rooms')}
            className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-all ${
              adminTab === 'rooms'
                ? 'bg-hotel-900 text-white shadow-sm'
                : 'bg-white border border-hotel-200 text-hotel-500 hover:text-hotel-700 hover:border-hotel-300'
            }`}
          >
            <BedDouble className="h-4 w-4" />
            Room Reservations
            <span className={`ml-1 flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[10px] font-bold ${
              adminTab === 'rooms' ? 'bg-white/20 text-white' : 'bg-hotel-100 text-hotel-600'
            }`}>
              {reservations.length}
            </span>
          </button>
          <button
            onClick={() => setAdminTab('dining')}
            className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-all ${
              adminTab === 'dining'
                ? 'bg-hotel-900 text-white shadow-sm'
                : 'bg-white border border-hotel-200 text-hotel-500 hover:text-hotel-700 hover:border-hotel-300'
            }`}
          >
            <UtensilsCrossed className="h-4 w-4" />
            Dining Reservations
            <span className={`ml-1 flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[10px] font-bold ${
              adminTab === 'dining' ? 'bg-white/20 text-white' : 'bg-hotel-100 text-hotel-600'
            }`}>
              {diningReservations.length}
            </span>
          </button>
        </div>

        {/* ==================== ROOMS TAB ==================== */}
        {adminTab === 'rooms' && (
          <>
        {/* Stats Cards */}
        <div className="grid sm:grid-cols-3 gap-6 mb-8">
          <div className="rounded-2xl bg-white p-6 shadow-sm border border-hotel-100">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                <ClipboardList className="h-6 w-6" />
              </div>
              <div>
                <p className="text-2xl font-bold text-hotel-900">{reservations.length}</p>
                <p className="text-sm text-hotel-500">Total Reservations</p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-sm border border-hotel-100">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-600">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <p className="text-2xl font-bold text-hotel-900">
                  {reservations.reduce((sum, r) => sum + r.guests, 0)}
                </p>
                <p className="text-sm text-hotel-500">Total Guests</p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-sm border border-hotel-100">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-100 text-gold-700">
                <BedDouble className="h-6 w-6" />
              </div>
              <div>
                <p className="text-2xl font-bold text-hotel-900">
                  {new Set(reservations.map((r) => r.roomType)).size}
                </p>
                <p className="text-sm text-hotel-500">Room Types Booked</p>
              </div>
            </div>
          </div>
        </div>

        {/* Room Availability */}
        <div className="rounded-2xl bg-white border border-hotel-100 shadow-sm p-6 mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                <BedDouble className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-hotel-900">Room Availability Today</h3>
                <p className="text-xs text-hotel-500">
                  <span className="font-semibold text-emerald-600">{totalAvailable}</span> available &middot;{' '}
                  <span className="font-semibold text-hotel-700">{totalBooked}</span> booked &middot;{' '}
                  {totalRooms} total
                </p>
              </div>
            </div>
            {/* Overall occupancy */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-medium text-hotel-500">Occupancy</span>
              <div className="w-32 h-2 rounded-full bg-hotel-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all"
                  style={{ width: `${totalRooms > 0 ? ((totalBooked / totalRooms) * 100) : 0}%` }}
                />
              </div>
              <span className="text-xs font-bold text-hotel-700">
                {totalRooms > 0 ? Math.round((totalBooked / totalRooms) * 100) : 0}%
              </span>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            {availability.map((room) => {
              const pct = room.total > 0 ? (room.booked / room.total) * 100 : 0;
              return (
                <div key={room.name} className="rounded-xl border border-hotel-100 p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className={`h-2.5 w-2.5 rounded-full ${room.dot}`} />
                      <span className="text-sm font-medium text-hotel-800">{room.name}</span>
                    </div>
                    {room.available > 0 ? (
                      <div className="flex items-center gap-1">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                        <span className="text-xs font-semibold text-emerald-600">{room.available} open</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1">
                        <XCircle className="h-3.5 w-3.5 text-red-400" />
                        <span className="text-xs font-semibold text-red-500">Full</span>
                      </div>
                    )}
                  </div>
                  {/* Progress bar */}
                  <div className="w-full h-1.5 rounded-full bg-hotel-100 overflow-hidden mb-2">
                    <div
                      className={`h-full rounded-full ${room.bar} transition-all`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs text-hotel-400">
                    <span>{room.booked} booked</span>
                    <span>{room.total} total</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Calendar View */}
        {view === 'calendar' && (
          <AdminCalendar
            reservations={reservations}
            onDeleteReservation={deleteReservation}
          />
        )}

        {/* List View */}
        {view === 'list' && (
          <>
            {/* Search + Filter toggle */}
            <div className="flex flex-col sm:flex-row gap-3 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-hotel-400" />
                <input
                  type="text"
                  placeholder="Search by name, email, phone, or room type..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-xl border border-hotel-200 bg-white py-3.5 pl-12 pr-4 text-sm text-hotel-900 placeholder:text-hotel-400 shadow-sm focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 focus:outline-none transition"
                />
                {search && (
                  <button
                    onClick={() => setSearch('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded-full text-hotel-400 hover:bg-hotel-100 hover:text-hotel-600 transition-colors"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium shadow-sm transition-all ${
                  showFilters || hasActiveFilters
                    ? 'border-gold-400 bg-gold-50 text-gold-700'
                    : 'border-hotel-200 bg-white text-hotel-600 hover:border-hotel-300'
                }`}
              >
                <Filter className="h-4 w-4" />
                Filters
                {hasActiveFilters && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold-600 text-[10px] font-bold text-white">
                    {(roomFilter !== 'All Rooms' ? 1 : 0) +
                      (statusFilter !== 'all' ? 1 : 0) +
                      (sortBy !== 'newest' ? 1 : 0)}
                  </span>
                )}
              </button>
            </div>

            {/* Filter panel */}
            {showFilters && (
              <div className="mb-6 rounded-xl border border-hotel-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-sm font-semibold text-hotel-900 flex items-center gap-2">
                    <Filter className="h-4 w-4 text-hotel-400" />
                    Filter & Sort
                  </h4>
                  {hasActiveFilters && (
                    <button
                      onClick={clearFilters}
                      className="text-xs font-medium text-red-500 hover:text-red-700 transition-colors flex items-center gap-1"
                    >
                      <X className="h-3 w-3" />
                      Clear all
                    </button>
                  )}
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  {/* Room type */}
                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-hotel-500">
                      <BedDouble className="h-3.5 w-3.5" />
                      Room Type
                    </label>
                    <select
                      value={roomFilter}
                      onChange={(e) => setRoomFilter(e.target.value)}
                      className="w-full rounded-lg border border-hotel-200 bg-white px-3 py-2 text-sm text-hotel-900 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 focus:outline-none transition"
                    >
                      {roomTypes.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  {/* Status */}
                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-hotel-500">
                      <CalendarDays className="h-3.5 w-3.5" />
                      Status
                    </label>
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
                      className="w-full rounded-lg border border-hotel-200 bg-white px-3 py-2 text-sm text-hotel-900 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 focus:outline-none transition"
                    >
                      <option value="all">All Statuses</option>
                      <option value="upcoming">Upcoming</option>
                      <option value="current">Current Stay</option>
                      <option value="past">Past</option>
                    </select>
                  </div>

                  {/* Sort */}
                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-hotel-500">
                      <ArrowUpDown className="h-3.5 w-3.5" />
                      Sort By
                    </label>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortBy)}
                      className="w-full rounded-lg border border-hotel-200 bg-white px-3 py-2 text-sm text-hotel-900 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 focus:outline-none transition"
                    >
                      <option value="newest">Newest First</option>
                      <option value="oldest">Oldest First</option>
                      <option value="checkIn-asc">Check-in (Earliest)</option>
                      <option value="checkIn-desc">Check-in (Latest)</option>
                      <option value="name-asc">Name (A-Z)</option>
                      <option value="guests-desc">Guests (Most)</option>
                    </select>
                  </div>
                </div>

                {/* Active filter pills */}
                {hasActiveFilters && (
                  <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-hotel-100">
                    {roomFilter !== 'All Rooms' && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-hotel-100 px-3 py-1 text-xs font-medium text-hotel-700">
                        {roomFilter}
                        <button onClick={() => setRoomFilter('All Rooms')} className="hover:text-red-500 transition-colors">
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    )}
                    {statusFilter !== 'all' && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-hotel-100 px-3 py-1 text-xs font-medium text-hotel-700">
                        {statusFilter === 'upcoming' ? 'Upcoming' : statusFilter === 'current' ? 'Current Stay' : 'Past'}
                        <button onClick={() => setStatusFilter('all')} className="hover:text-red-500 transition-colors">
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    )}
                    {sortBy !== 'newest' && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-hotel-100 px-3 py-1 text-xs font-medium text-hotel-700">
                        Sort: {
                          sortBy === 'oldest' ? 'Oldest First' :
                          sortBy === 'checkIn-asc' ? 'Check-in Earliest' :
                          sortBy === 'checkIn-desc' ? 'Check-in Latest' :
                          sortBy === 'name-asc' ? 'Name A-Z' :
                          'Most Guests'
                        }
                        <button onClick={() => setSortBy('newest')} className="hover:text-red-500 transition-colors">
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Result count */}
            {(search || hasActiveFilters) && filtered.length > 0 && (
              <p className="mb-4 text-sm text-hotel-500">
                Showing <span className="font-semibold text-hotel-700">{filtered.length}</span> of{' '}
                <span className="font-semibold text-hotel-700">{reservations.length}</span> reservations
              </p>
            )}

            {/* Reservations List */}
            {filtered.length === 0 ? (
              <div className="rounded-2xl bg-white border border-hotel-100 p-16 text-center shadow-sm">
                <ClipboardList className="mx-auto h-16 w-16 text-hotel-200 mb-4" />
                <h3 className="font-serif text-xl font-bold text-hotel-900 mb-2">
                  {reservations.length === 0 ? 'No Reservations Yet' : 'No Results Found'}
                </h3>
                <p className="text-hotel-500 mb-4">
                  {reservations.length === 0
                    ? 'Reservations from the booking form will appear here.'
                    : 'Try adjusting your search or filters.'}
                </p>
                {(search || hasActiveFilters) && reservations.length > 0 && (
                  <button
                    onClick={clearFilters}
                    className="rounded-lg bg-hotel-100 px-4 py-2 text-sm font-medium text-hotel-700 transition-colors hover:bg-hotel-200"
                  >
                    Clear All Filters
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {filtered.map((reservation) => {
                    const isExpanded = expandedId === reservation.id;
                    return (
                      <div
                        key={reservation.id}
                        className="rounded-2xl bg-white border border-hotel-100 shadow-sm overflow-hidden transition-shadow hover:shadow-md"
                      >
                        {/* Main row */}
                        <div
                          className="flex items-center p-5 cursor-pointer"
                          onClick={() => setExpandedId(isExpanded ? null : reservation.id)}
                        >
                          <div className="flex items-center gap-4 min-w-0">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-100 text-gold-700 font-bold text-sm">
                              {reservation.fullName
                                .split(' ')
                                .map((n) => n[0])
                                .join('')
                                .toUpperCase()
                                .slice(0, 2)}
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <h4 className="font-semibold text-hotel-900 truncate">
                                  {reservation.fullName}
                                </h4>
                                {getStatusBadge(reservation.checkIn, reservation.checkOut)}
                              </div>
                              <p className="text-sm text-hotel-500 truncate">{reservation.email}</p>
                            </div>
                          </div>

                          <div className="ml-auto flex items-center gap-6">
                            <div className="hidden md:flex items-center gap-6 text-sm text-hotel-600">
                              <div className="flex items-center gap-2">
                                <BedDouble className="h-4 w-4 text-hotel-400" />
                                {reservation.roomType}
                              </div>
                              <div className="flex items-center gap-2">
                                <CalendarDays className="h-4 w-4 text-hotel-400" />
                                {formatDate(reservation.checkIn)}
                              </div>
                              <div className="flex items-center gap-2">
                                <Users className="h-4 w-4 text-hotel-400" />
                                {reservation.guests}
                              </div>
                            </div>

                            <div className="flex items-center gap-3">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (confirm('Are you sure you want to delete this reservation?')) {
                                    deleteReservation(reservation.id);
                                  }
                                }}
                                className="flex h-9 w-9 items-center justify-center rounded-lg text-hotel-400 transition-colors hover:bg-red-50 hover:text-red-500"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                              {isExpanded ? (
                                <ChevronUp className="h-5 w-5 text-hotel-400" />
                              ) : (
                                <ChevronDown className="h-5 w-5 text-hotel-400" />
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Expanded details */}
                        {isExpanded && (
                          <div className="border-t border-hotel-100 bg-hotel-50/50 px-5 py-5">
                            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                              <div className="flex items-start gap-3">
                                <Mail className="h-4 w-4 mt-0.5 text-hotel-400" />
                                <div>
                                  <p className="text-xs text-hotel-400 font-medium uppercase tracking-wider">
                                    Email
                                  </p>
                                  <p className="text-sm text-hotel-800">{reservation.email}</p>
                                </div>
                              </div>
                              <div className="flex items-start gap-3">
                                <Phone className="h-4 w-4 mt-0.5 text-hotel-400" />
                                <div>
                                  <p className="text-xs text-hotel-400 font-medium uppercase tracking-wider">
                                    Phone
                                  </p>
                                  <p className="text-sm text-hotel-800">{reservation.phone}</p>
                                </div>
                              </div>
                              <div className="flex items-start gap-3">
                                <CalendarDays className="h-4 w-4 mt-0.5 text-hotel-400" />
                                <div>
                                  <p className="text-xs text-hotel-400 font-medium uppercase tracking-wider">
                                    Stay Dates
                                  </p>
                                  <p className="text-sm text-hotel-800">
                                    {formatDate(reservation.checkIn)} &mdash;{' '}
                                    {formatDate(reservation.checkOut)}
                                  </p>
                                </div>
                              </div>
                              <div className="flex items-start gap-3">
                                <BedDouble className="h-4 w-4 mt-0.5 text-hotel-400" />
                                <div>
                                  <p className="text-xs text-hotel-400 font-medium uppercase tracking-wider">
                                    Room &amp; Guests
                                  </p>
                                  <p className="text-sm text-hotel-800">
                                    {reservation.roomType} &middot; {reservation.guests}{' '}
                                    {reservation.guests === 1 ? 'guest' : 'guests'}
                                  </p>
                                </div>
                              </div>
                            </div>
                            {reservation.specialRequests && (
                              <div className="mt-4 rounded-xl bg-white p-4 border border-hotel-100">
                                <p className="text-xs text-hotel-400 font-medium uppercase tracking-wider mb-1">
                                  Special Requests
                                </p>
                                <p className="text-sm text-hotel-700">{reservation.specialRequests}</p>
                              </div>
                            )}
                            <p className="mt-4 text-xs text-hotel-400">
                              Booked on {new Date(reservation.createdAt).toLocaleString()}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
              </div>
            )}
          </>
        )}
          </>
        )}

        {/* ==================== DINING TAB ==================== */}
        {adminTab === 'dining' && (
          <>
            {/* Dining Stats */}
            <div className="grid sm:grid-cols-3 gap-6 mb-8">
              <div className="rounded-2xl bg-white p-6 shadow-sm border border-hotel-100">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                    <UtensilsCrossed className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-hotel-900">{diningReservations.length}</p>
                    <p className="text-sm text-hotel-500">Table Reservations</p>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl bg-white p-6 shadow-sm border border-hotel-100">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-600">
                    <Users className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-hotel-900">
                      {diningReservations.reduce((sum, r) => sum + r.guests, 0)}
                    </p>
                    <p className="text-sm text-hotel-500">Total Dining Guests</p>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl bg-white p-6 shadow-sm border border-hotel-100">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                    <CalendarDays className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-hotel-900">
                      {diningReservations.filter((r) => r.date >= todayStr).length}
                    </p>
                    <p className="text-sm text-hotel-500">Upcoming Reservations</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Dining search */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-hotel-400" />
                <input
                  type="text"
                  placeholder="Search by name, email, phone, or restaurant..."
                  value={diningSearch}
                  onChange={(e) => setDiningSearch(e.target.value)}
                  className="w-full rounded-xl border border-hotel-200 bg-white py-3.5 pl-12 pr-4 text-sm text-hotel-900 placeholder:text-hotel-400 shadow-sm focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 focus:outline-none transition"
                />
                {diningSearch && (
                  <button
                    onClick={() => setDiningSearch('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded-full text-hotel-400 hover:bg-hotel-100 hover:text-hotel-600 transition-colors"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Dining Reservations List */}
            {filteredDining.length === 0 ? (
              <div className="rounded-2xl bg-white border border-hotel-100 p-16 text-center shadow-sm">
                <UtensilsCrossed className="mx-auto h-16 w-16 text-hotel-200 mb-4" />
                <h3 className="font-serif text-xl font-bold text-hotel-900 mb-2">
                  {diningReservations.length === 0 ? 'No Table Reservations Yet' : 'No Results Found'}
                </h3>
                <p className="text-hotel-500 mb-4">
                  {diningReservations.length === 0
                    ? 'Table reservations from the dining form will appear here.'
                    : 'Try adjusting your search.'}
                </p>
                {diningSearch && diningReservations.length > 0 && (
                  <button
                    onClick={() => setDiningSearch('')}
                    className="rounded-lg bg-hotel-100 px-4 py-2 text-sm font-medium text-hotel-700 transition-colors hover:bg-hotel-200"
                  >
                    Clear Search
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredDining.map((res) => {
                  const isExpanded = diningExpandedId === res.id;
                  return (
                    <div
                      key={res.id}
                      className="rounded-2xl bg-white border border-hotel-100 shadow-sm overflow-hidden transition-shadow hover:shadow-md"
                    >
                      {/* Main row */}
                      <div
                        className="flex items-center p-5 cursor-pointer"
                        onClick={() => setDiningExpandedId(isExpanded ? null : res.id)}
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-700 font-bold text-sm">
                            {res.fullName
                              .split(' ')
                              .map((n) => n[0])
                              .join('')
                              .toUpperCase()
                              .slice(0, 2)}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <h4 className="font-semibold text-hotel-900 truncate">
                                {res.fullName}
                              </h4>
                              {getDiningStatusBadge(res.date)}
                            </div>
                            <p className="text-sm text-hotel-500 truncate">{res.email}</p>
                          </div>
                        </div>

                        <div className="ml-auto flex items-center gap-6">
                          <div className="hidden md:flex items-center gap-6 text-sm text-hotel-600">
                            <div className="flex items-center gap-2">
                              <UtensilsCrossed className="h-4 w-4 text-hotel-400" />
                              {res.restaurant}
                            </div>
                            <div className="flex items-center gap-2">
                              <CalendarDays className="h-4 w-4 text-hotel-400" />
                              {formatDate(res.date)}
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4 text-hotel-400" />
                              {formatTime(res.time)}
                            </div>
                            <div className="flex items-center gap-2">
                              <Users className="h-4 w-4 text-hotel-400" />
                              {res.guests}
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                if (confirm('Are you sure you want to delete this dining reservation?')) {
                                  deleteDiningReservation(res.id);
                                }
                              }}
                              className="flex h-9 w-9 items-center justify-center rounded-lg text-hotel-400 transition-colors hover:bg-red-50 hover:text-red-500"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                            {isExpanded ? (
                              <ChevronUp className="h-5 w-5 text-hotel-400" />
                            ) : (
                              <ChevronDown className="h-5 w-5 text-hotel-400" />
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Expanded details */}
                      {isExpanded && (
                        <div className="border-t border-hotel-100 bg-hotel-50/50 px-5 py-5">
                          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div className="flex items-start gap-3">
                              <Mail className="h-4 w-4 mt-0.5 text-hotel-400" />
                              <div>
                                <p className="text-xs text-hotel-400 font-medium uppercase tracking-wider">Email</p>
                                <p className="text-sm text-hotel-800">{res.email}</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-3">
                              <Phone className="h-4 w-4 mt-0.5 text-hotel-400" />
                              <div>
                                <p className="text-xs text-hotel-400 font-medium uppercase tracking-wider">Phone</p>
                                <p className="text-sm text-hotel-800">{res.phone}</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-3">
                              <CalendarDays className="h-4 w-4 mt-0.5 text-hotel-400" />
                              <div>
                                <p className="text-xs text-hotel-400 font-medium uppercase tracking-wider">Date & Time</p>
                                <p className="text-sm text-hotel-800">
                                  {formatDate(res.date)} at {formatTime(res.time)}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-start gap-3">
                              <Users className="h-4 w-4 mt-0.5 text-hotel-400" />
                              <div>
                                <p className="text-xs text-hotel-400 font-medium uppercase tracking-wider">Restaurant & Guests</p>
                                <p className="text-sm text-hotel-800">
                                  {res.restaurant} &middot; {res.guests}{' '}
                                  {res.guests === 1 ? 'guest' : 'guests'}
                                </p>
                              </div>
                            </div>
                          </div>
                          {res.specialRequests && (
                            <div className="mt-4 rounded-xl bg-white p-4 border border-hotel-100">
                              <p className="text-xs text-hotel-400 font-medium uppercase tracking-wider mb-1">
                                Special Requests
                              </p>
                              <p className="text-sm text-hotel-700">{res.specialRequests}</p>
                            </div>
                          )}
                          <p className="mt-4 text-xs text-hotel-400">
                            Booked on {new Date(res.createdAt).toLocaleString()}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
