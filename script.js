// Fake in-memory data for the UI
const rooms = [
  {
    number: "101",
    type: "standard",
    rate: 120,
    status: "available",
    ac: true,
    capacity: 2,
    facilities: ["Queen bed", "Wi‑Fi", "TV"],
    photo:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=60",
  },
  {
    number: "102",
    type: "standard",
    rate: 110,
    status: "occupied",
    ac: false,
    capacity: 2,
    facilities: ["Double bed", "Wi‑Fi"],
    photo:
      "https://images.unsplash.com/photo-1520256862855-398228c41684?auto=format&fit=crop&w=600&q=60",
  },
  {
    number: "201",
    type: "deluxe",
    rate: 180,
    status: "available",
    ac: true,
    capacity: 3,
    facilities: ["King bed", "AC", "Wi‑Fi", "Balcony", "Mini‑fridge"],
    photo:
      "https://images.unsplash.com/photo-1501117716987-c8e1ecb2108a?auto=format&fit=crop&w=600&q=60",
  },
  {
    number: "202",
    type: "deluxe",
    rate: 185,
    status: "cleaning",
    ac: true,
    capacity: 3,
    facilities: ["King bed", "AC", "Wi‑Fi", "Work desk"],
    photo:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=60",
  },
  {
    number: "301",
    type: "suite",
    rate: 260,
    status: "occupied",
    ac: true,
    capacity: 4,
    facilities: ["Suite", "Living area", "AC", "Wi‑Fi", "Bathtub"],
    photo:
      "https://images.unsplash.com/photo-1512914890250-353c97c9e7e2?auto=format&fit=crop&w=600&q=60",
  },
  {
    number: "302",
    type: "suite",
    rate: 255,
    status: "maintenance",
    ac: true,
    capacity: 4,
    facilities: ["Suite", "AC", "Wi‑Fi"],
    photo:
      "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=600&q=60",
  },
];

let bookings = [
  {
    guest: "John Carter",
    room: "201",
    checkIn: "2025-12-04",
    checkOut: "2025-12-07",
    guests: 2,
    status: "Checked-in",
  },
  {
    guest: "Emily Stone",
    room: "301",
    checkIn: "2025-12-03",
    checkOut: "2025-12-06",
    guests: 3,
    status: "Checked-in",
  },
  {
    guest: "Arjun Patel",
    room: "102",
    checkIn: "2025-12-04",
    checkOut: "2025-12-05",
    guests: 1,
    status: "Arriving",
  },
];

const guests = [
  {
    name: "John Carter",
    email: "john.carter@example.com",
    phone: "+1 202 555 0123",
    lastStay: "2025-10-19",
    notes: "Prefers high floor",
  },
  {
    name: "Emily Stone",
    email: "emily.stone@example.com",
    phone: "+1 202 555 0189",
    lastStay: "2025-09-06",
    notes: "Allergic to peanuts",
  },
];

const staff = [
  { name: "Maria Rodriguez", role: "Front Desk", shift: "Morning", status: "On duty" },
  { name: "Liam Johnson", role: "Housekeeping", shift: "Day", status: "On duty" },
  { name: "Sophia Chen", role: "Manager", shift: "Full day", status: "Available" },
  { name: "David Kim", role: "Maintenance", shift: "Evening", status: "On duty" },
];

const orders = [];

function formatDate(dateStr) {
  if (!dateStr) return "-";
  const d = new Date(dateStr + "T00:00:00");
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString(undefined, {
    month: "short",
    day: "2-digit",
  });
}

function renderRooms() {
  const body = document.querySelector("#roomsTable tbody");
  const gallery = document.getElementById("roomGallery");
  const statusFilter = document.getElementById("roomFilterStatus").value;
  const typeFilter = document.getElementById("roomFilterType").value;
  const acFilter = document.getElementById("roomFilterAC").value;
  const minPrice = Number(
    document.getElementById("roomFilterMinPrice").value || "0"
  );
  const maxPriceInput = document.getElementById("roomFilterMaxPrice").value;
  const maxPrice = maxPriceInput ? Number(maxPriceInput) : Infinity;
  const minCapacity = Number(
    document.getElementById("roomFilterCapacity").value || "0"
  );

  body.innerHTML = "";
  if (gallery) gallery.innerHTML = "";

  const filteredRooms = rooms
    .filter((room) => {
      const matchesStatus =
        statusFilter === "all" ? true : room.status === statusFilter;
      const matchesType = typeFilter === "all" ? true : room.type === typeFilter;
      const matchesAC =
        acFilter === "all"
          ? true
          : acFilter === "ac"
          ? room.ac
          : !room.ac;
      const matchesPrice = room.rate >= minPrice && room.rate <= maxPrice;
      const matchesCapacity = minCapacity ? room.capacity >= minCapacity : true;
      const match =
        matchesStatus && matchesType && matchesAC && matchesPrice && matchesCapacity
      return match;
    })
  
  filteredRooms.forEach((room) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${room.number}</td>
      <td>${room.type[0].toUpperCase() + room.type.slice(1)}</td>
      <td>$${room.rate}</td>
      <td>${room.ac ? "AC" : "Non-AC"}</td>
      <td>${room.capacity}</td>
      <td>
        <span class="status-pill ${room.status}">
          <span class="status-dot"></span>
          ${room.status[0].toUpperCase() + room.status.slice(1)}
        </span>
      </td>
      <td>${room.facilities.join(", ")}</td>
    `;
    body.appendChild(tr);
  });

  if (gallery) {
    filteredRooms.forEach((room) => {
      const card = document.createElement("div");
      card.className = "room-card";
      card.innerHTML = `
        <div class="room-card-image-wrapper">
          <img src="${room.photo}" alt="Room ${room.number}" class="room-card-image" />
          <div class="room-card-chip">${room.type[0].toUpperCase() +
            room.type.slice(1)} · ${room.ac ? "AC" : "Non-AC"}</div>
        </div>
        <div class="room-card-body">
          <div class="room-card-title">
            <span>Room ${room.number}</span>
            <span>$${room.rate}/night</span>
          </div>
          <div class="room-card-meta">
            <span>${room.capacity} guests</span>
            <span>${room.status}</span>
          </div>
          <div class="room-card-facilities">
            ${room.facilities.join(", ")}
          </div>
        </div>
      `;
      gallery.appendChild(card);
    });
  }
}

function isRoomAvailableOnRange(roomNumber, from, to) {
  if (!from || !to) return true;
  const fromDate = new Date(from);
  const toDate = new Date(to);
  return !bookings.some((b) => {
    if (b.room !== roomNumber) return false;
    const bFrom = new Date(b.checkIn);
    const bTo = new Date(b.checkOut);
    return fromDate < bTo && toDate > bFrom;
  });
}

function filterByAvailability() {
  const from = document.getElementById("availabilityFrom").value;
  const to = document.getElementById("availabilityTo").value;
  if (!from || !to) {
    renderRooms();
    return;
  }

  const body = document.querySelector("#roomsTable tbody");
  body.innerHTML = "";

  rooms
    .filter((room) => isRoomAvailableOnRange(room.number, from, to))
    .forEach((room) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${room.number}</td>
        <td>${room.type[0].toUpperCase() + room.type.slice(1)}</td>
        <td>$${room.rate}</td>
        <td>${room.ac ? "AC" : "Non-AC"}</td>
        <td>${room.capacity}</td>
        <td>
          <span class="status-pill ${room.status}">
            <span class="status-dot"></span>
            ${room.status[0].toUpperCase() + room.status.slice(1)}
          </span>
        </td>
        <td>${room.facilities.join(", ")}</td>
      `;
      body.appendChild(tr);
    });
}

function renderBookings() {
  const body = document.querySelector("#bookingsTable tbody");
  const todayBody = document.querySelector("#todayBookingsTable tbody");
  body.innerHTML = "";
  todayBody.innerHTML = "";

  const today = new Date().toISOString().slice(0, 10);

  bookings.forEach((b) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${b.guest}</td>
      <td>${b.room}</td>
      <td>${formatDate(b.checkIn)}</td>
      <td>${formatDate(b.checkOut)}</td>
      <td>${b.guests}</td>
      <td>${b.status}</td>
    `;
    body.appendChild(tr);

    if (b.checkIn === today) {
      const trToday = document.createElement("tr");
      const nights =
        (new Date(b.checkOut) - new Date(b.checkIn)) / (1000 * 60 * 60 * 24) || 1;
      trToday.innerHTML = `
        <td>${b.guest}</td>
        <td>${b.room}</td>
        <td>${formatDate(b.checkIn)}</td>
        <td>${nights}</td>
        <td>${b.status}</td>
      `;
      todayBody.appendChild(trToday);
    }
  });
}

function renderGuests() {
  const body = document.querySelector("#guestsTable tbody");
  body.innerHTML = "";

  guests.forEach((g) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${g.name}</td>
      <td>${g.email}</td>
      <td>${g.phone}</td>
      <td>${formatDate(g.lastStay)}</td>
      <td>${g.notes}</td>
    `;
    body.appendChild(tr);
  });
}

function renderStaff() {
  const body = document.querySelector("#staffTable tbody");
  body.innerHTML = "";

  staff.forEach((s) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${s.name}</td>
      <td>${s.role}</td>
      <td>${s.shift}</td>
      <td>${s.status}</td>
    `;
    body.appendChild(tr);
  });
}

function renderOrders() {
  const body = document.querySelector("#ordersTable tbody");
  if (!body) return;
  body.innerHTML = "";

  orders.forEach((o) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${o.room}</td>
      <td>${o.guest}</td>
      <td>${o.items}</td>
      <td>${o.time || "Now"}</td>
    `;
    body.appendChild(tr);
  });
}

function renderRoomStatusChips() {
  const container = document.getElementById("roomStatusChips");
  container.innerHTML = "";

  const counts = rooms.reduce(
    (acc, room) => {
      acc[room.status] = (acc[room.status] || 0) + 1;
      return acc;
    },
    { available: 0, occupied: 0, cleaning: 0, maintenance: 0 }
  );

  const items = [
    { key: "Available", value: counts.available },
    { key: "Occupied", value: counts.occupied },
    { key: "Cleaning", value: counts.cleaning },
    { key: "Maintenance", value: counts.maintenance },
  ];

  items.forEach((item) => {
    const chip = document.createElement("div");
    chip.className = "chip";
    chip.innerHTML = `
      <span class="chip-key">${item.key}</span>
      <span class="chip-value">${item.value}</span>
    `;
    container.appendChild(chip);
  });
}

function populateRoomSelect() {
  const select = document.getElementById("roomSelect");
  select.innerHTML = "";

  rooms.forEach((room) => {
    if (room.status === "available") {
      const option = document.createElement("option");
      option.value = room.number;
      option.textContent = `${room.number} · ${
        room.type[0].toUpperCase() + room.type.slice(1)
      } · $${room.rate}/night`;
      select.appendChild(option);
    }
  });
}

function openSection(sectionId) {
  document.querySelectorAll(".section").forEach((sec) => {
    sec.classList.toggle("active", sec.id === sectionId);
  });

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.section === sectionId);
  });
}

function openBookingModal() {
  populateRoomSelect();
  document.getElementById("bookingModal").classList.remove("hidden");
}

function closeBookingModal() {
  document.getElementById("bookingModal").classList.add("hidden");
  document.getElementById("bookingForm").reset();
}

function initNavigation() {
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      openSection(btn.dataset.section);
    });
  });
}

function initBookingForm() {
  const newBookingBtn = document.getElementById("newBookingBtn");
  const openBookingFormBtn = document.getElementById("openBookingForm");
  const closeBtn = document.getElementById("closeBookingModal");
  const cancelBtn = document.getElementById("cancelBooking");
  const modal = document.getElementById("bookingModal");
  const form = document.getElementById("bookingForm");

  if (newBookingBtn) {
    newBookingBtn.addEventListener("click", openBookingModal);
  }
  if (openBookingFormBtn) {
    openBookingFormBtn.addEventListener("click", () => {
      openSection("bookings");
      openBookingModal();
    });
  }
  if (closeBtn) {
    closeBtn.addEventListener("click", closeBookingModal);
  }
  if (cancelBtn) {
    cancelBtn.addEventListener("click", closeBookingModal);
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal.querySelector(".modal-backdrop")) {
        closeBookingModal();
      }
    });
  }

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const guestName = document.getElementById("guestName").value.trim();
    const guestEmail = document.getElementById("guestEmail").value.trim();
    const checkIn = document.getElementById("checkIn").value;
    const checkOut = document.getElementById("checkOut").value;
    const numGuests = Number(document.getElementById("numGuests").value) || 1;
    const room = document.getElementById("roomSelect").value;

    if (!guestName || !checkIn || !checkOut || !room) return;

    bookings.unshift({
      guest: guestName,
      room,
      checkIn,
      checkOut,
      guests: numGuests,
      status: "Booked",
    });

    if (!guests.some((g) => g.name === guestName)) {
      guests.push({
        name: guestName,
        email: guestEmail || "—",
        phone: "—",
        lastStay: checkOut,
        notes: "New guest",
      });
    }

    renderBookings();
    renderGuests();
    closeBookingModal();
  });
}

function initFilters() {
  const statusEl = document.getElementById("roomFilterStatus");
  const typeEl = document.getElementById("roomFilterType");
  const acEl = document.getElementById("roomFilterAC");
  const minPriceEl = document.getElementById("roomFilterMinPrice");
  const maxPriceEl = document.getElementById("roomFilterMaxPrice");
  const capacityEl = document.getElementById("roomFilterCapacity");
  const availabilityBtn = document.getElementById("checkAvailabilityBtn");

  if (statusEl) statusEl.addEventListener("change", renderRooms);
  if (typeEl) typeEl.addEventListener("change", renderRooms);
  if (acEl) acEl.addEventListener("change", renderRooms);
  if (minPriceEl) minPriceEl.addEventListener("input", renderRooms);
  if (maxPriceEl) maxPriceEl.addEventListener("input", renderRooms);
  if (capacityEl) capacityEl.addEventListener("input", renderRooms);

  if (availabilityBtn) {
    availabilityBtn.addEventListener("click", (e) => {
      e.preventDefault();
      filterByAvailability();
    });
  }
}

function initThemeToggle() {
  const darkBtn = document.getElementById("darkModeBtn");
  const lightBtn = document.getElementById("lightModeBtn");

  if (darkBtn) {
    darkBtn.addEventListener("click", () => {
      document.documentElement.classList.remove("light");
    });
  }

  if (lightBtn) {
    lightBtn.addEventListener("click", () => {
      document.documentElement.classList.add("light");
    });
  }
}

function initFoodOrderForm() {
  const form = document.getElementById("foodOrderForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const room = document.getElementById("orderRoomNumber").value.trim();
    const guest = document.getElementById("orderGuestName").value.trim();
    const items = document.getElementById("orderItems").value.trim();
    const time = document.getElementById("orderTime").value;

    if (!room || !guest || !items) return;

    orders.unshift({
      room,
      guest,
      items,
      time,
    });

    renderOrders();
    form.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initBookingForm();
  initFilters();
  initThemeToggle();
  initFoodOrderForm();

  renderRooms();
  renderBookings();
  renderGuests();
  renderStaff();
  renderRoomStatusChips();
  renderOrders();
});


