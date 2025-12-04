# AzureStay Hotel Management (Static Website)

A modern, single-page **hotel management dashboard** UI built with **HTML, CSS and vanilla JavaScript**.  
It shows a dashboard, rooms list, bookings, guests, staff, and a simple booking form using in-memory demo data.

## Running the site

You can open it directly or run a tiny static server:

### Option 1 – Open directly

1. Open `index.html` in your browser (double-click it or use "Open With" → your browser).

### Option 2 – Using Node (recommended for a real project)

1. Make sure you have **Node.js** installed.
2. In this folder, install the simple static server:

   ```bash
   npm install
   ```

3. Start the dev server:

   ```bash
   npm run dev
   ```

4. Open the printed URL (usually `http://localhost:3000` or `http://localhost:5000`).

## Features

- **Dashboard**: Key performance cards (occupancy, available rooms, revenue, etc.).
- **Rooms**: List with filters by status (available/occupied/cleaning/maintenance) and type.
- **Bookings**: All bookings table + "Today’s bookings" on dashboard.
- **Guests**: Basic guest directory with last stay and notes.
- **Staff**: Simple staff/shift overview.
- **New booking modal**: Add a booking in-memory and see it appear in the tables.
- **Theme toggle**: Light/dark styling via the "Toggle theme" button in the sidebar.

This is a **frontend-only demo** — no real backend or database. It’s meant as a starting point or UI concept for a hotel management system.



