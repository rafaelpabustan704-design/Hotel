# Grand Horizon Hotel & Resort

A modern, full-featured hotel website built with **React**, **TypeScript**, and **Tailwind CSS**. The application includes a customer-facing landing page with an interactive booking system and a protected admin dashboard for managing reservations.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Usage Guide](#usage-guide)
  - [Customer Side](#customer-side)
  - [Admin Dashboard](#admin-dashboard)
- [Customization](#customization)
- [Scripts](#scripts)

---

## Features

### Customer-Facing Website
- **Hero Section** — Full-screen background with call-to-action and trust badges (Free Cancellation, Best Price Guarantee, Instant Confirmation, Secure Payment)
- **About Section** — Hotel introduction with a 5-photo auto-advancing carousel
- **Rooms Section** — Room cards with detailed modals featuring photo galleries, specs, and inclusions
- **Dining & Cuisine** — Restaurant cards with operating hours and a "Reserve a Table" pop-up form, plus a 5-photo signature dishes carousel
- **Availability Calendar** — Interactive monthly calendar where customers can click any date to view real-time room availability by type
- **Hotel Amenities** — Visual grid with a luxury background photo and glassmorphism-style cards
- **Contact Information** — Hotel contact details and location
- **Booking Modal** — Full reservation form with an integrated date-picker calendar showing existing bookings

### Admin Dashboard
- **Room Reservations** — Calendar and list views with search, filtering (room type, status, sort), and expandable detail rows
- **Dining Reservations** — Dedicated tab for table reservation management with search and expandable details
- **Real-Time Room Availability** — Occupancy dashboard showing booked vs. available rooms per type with progress bars
- **Stats Overview** — At-a-glance metrics for total reservations, guests, and room types booked

### General
- Fully responsive design (mobile, tablet, desktop)
- Data persistence via `localStorage`
- Sample mock data pre-loaded for demonstration
- Smooth animations and transitions throughout

---

## Tech Stack

| Technology        | Purpose                          |
|-------------------|----------------------------------|
| React 19          | UI framework                     |
| TypeScript 5.9    | Type-safe development            |
| Vite 7            | Build tool and dev server        |
| Tailwind CSS 4    | Utility-first styling            |
| React Router DOM  | Client-side routing              |
| Lucide React      | Icon library                     |
| localStorage      | Client-side data persistence     |

---

## Getting Started

### Prerequisites

- **Node.js** 18+ and **npm** (or yarn/pnpm)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd Hotel

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173` (or the next available port).

---

## Project Structure

```
Hotel/
├── public/
│   └── images/
│       └── hero.jpg                  # Hero background image
├── src/
│   ├── components/
│   │   ├── About.tsx                 # Hotel introduction with photo carousel
│   │   ├── Amenities.tsx             # Amenities grid with background image
│   │   ├── Availability.tsx          # Availability calendar + room status sidebar
│   │   ├── BookingModal.tsx          # Room reservation pop-up form
│   │   ├── Calendar.tsx              # Shared calendar components (Customer, Admin, Booking Picker)
│   │   ├── Contact.tsx               # Contact information section
│   │   ├── Dining.tsx                # Restaurants, food carousel, dining highlights
│   │   ├── DiningReservationModal.tsx # Table reservation pop-up form
│   │   ├── Footer.tsx                # Site footer with navigation links
│   │   ├── Hero.tsx                  # Full-screen hero with trust badges
│   │   ├── Navbar.tsx                # Responsive navigation bar
│   │   └── Rooms.tsx                 # Room cards with detail modals
│   ├── context/
│   │   ├── ReservationContext.tsx     # Room reservation state management
│   │   └── DiningReservationContext.tsx # Dining reservation state management
│   ├── pages/
│   │   ├── LandingPage.tsx           # Composes all customer-facing sections
│   │   └── AdminPage.tsx             # Admin dashboard with tabs for rooms & dining
│   ├── types.ts                      # TypeScript interfaces
│   ├── index.css                     # Tailwind imports and custom theme
│   ├── App.tsx                       # Root component with routing and providers
│   └── main.tsx                      # Application entry point
├── index.html
├── package.json
├── vite.config.ts
└── tsconfig.json
```

---

## Usage Guide

### Customer Side

The landing page is the default route (`/`). Customers can:

1. **Browse the hotel** — Scroll through sections: About, Rooms, Dining, Availability, Amenities, and Contact
2. **Book a room** — Click "Book Now" or "Reserve Your Stay" to open the booking modal
   - Select check-in and check-out dates on the interactive calendar
   - Fill in personal details (name, email, phone)
   - Choose room type and number of guests
   - Add optional special requests
   - Submit to confirm the reservation
3. **Reserve a table** — Click "Reserve a Table" on any restaurant card in the Dining section
   - The restaurant is pre-selected based on the card clicked
   - Choose date, time, and party size
   - Fill in contact details and submit
4. **Check availability** — Visit the Availability section and click any date on the calendar to see how many rooms are available by type

### Admin Dashboard

The admin page is accessible via the **Admin** link in the website footer, or by navigating directly to `/admin`.

#### Accessing the Admin Page

1. Scroll to the bottom of the landing page
2. Click **Admin** in the footer navigation links
3. Alternatively, navigate to `http://localhost:5173/admin` in your browser

#### Room Reservations Tab

This is the default view when you open the admin page.

- **Stats Cards** — View total reservations, total guests, and room types booked at a glance
- **Room Availability Panel** — See today's real-time occupancy with per-room-type breakdowns and an overall occupancy percentage bar
- **Calendar View** — Toggle to "Calendar" to see reservations plotted on a monthly calendar; click any day to see full details
- **List View** — Toggle to "List" for a searchable, filterable table of all reservations
  - **Search** — Filter by guest name, email, phone, or room type
  - **Filters** — Filter by room type, reservation status (Upcoming, Current, Past), and sort order
  - **Expand** — Click any reservation row to see full details (email, phone, stay dates, room, guests, special requests)
  - **Delete** — Click the trash icon to remove a reservation

#### Dining Reservations Tab

1. Click the **Dining Reservations** tab at the top of the admin page
2. View stats: total table reservations, total dining guests, and upcoming reservations
3. **Search** by guest name, email, phone, or restaurant name
4. **Expand** any row to see full booking details (email, phone, date & time, restaurant, guests, special requests)
5. **Delete** dining reservations with the trash icon

#### Navigation

- Use the **Back to Home** link at the top of the admin page to return to the landing page

---

## Customization

### Hotel Branding

- **Colors** — Edit `src/index.css` to modify the `@theme` color palette (`gold` and `hotel` scales)
- **Fonts** — Custom fonts (Playfair Display, Inter) are loaded via Google Fonts in `index.html`
- **Hero Image** — Replace `public/images/hero.jpg` with your own high-resolution image
- **Hotel Name** — Search for "Grand Horizon" across the codebase to update the brand name

### Room Inventory

- Room types and total counts are defined in `src/components/Availability.tsx` and `src/pages/AdminPage.tsx` in the `ROOM_INVENTORY` constant
- Room details, images, and pricing are configured in `src/components/Rooms.tsx`

### Restaurant Data

- Restaurant names, cuisines, hours, and descriptions are in `src/components/Dining.tsx`
- The food gallery images and dining highlights are also configured there

### Mock Data

- Sample room reservations: `src/context/ReservationContext.tsx`
- Sample dining reservations: `src/context/DiningReservationContext.tsx`
- Mock data loads automatically when `localStorage` is empty; delete all reservations or clear `localStorage` to reset

---

## Scripts

| Command            | Description                              |
|--------------------|------------------------------------------|
| `npm run dev`      | Start the Vite development server        |
| `npm run build`    | Type-check and build for production      |
| `npm run preview`  | Preview the production build locally     |
| `npm run lint`     | Run ESLint across the project            |

---

Built with React + TypeScript + Tailwind CSS.
