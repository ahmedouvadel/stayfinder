/* =========================================================
   StayFinder — storage.js
   Petite couche d'accès au localStorage (lecture/écriture JSON).
   Toutes les clés du projet sont regroupées ici.
   ========================================================= */

const STORAGE_KEYS = {
  favorites: "sf_favorites",            // tableau d'identifiants d'hôtels
  search: "sf_search",                  // dernière recherche (destination, dates, voyageurs…)
  pendingBooking: "sf_pending_booking", // sélection en cours (hôtel, chambre, dates)
  bookings: "sf_bookings"               // réservations de démonstration confirmées
};

/* Lit une valeur JSON ; renvoie `fallback` si absente ou invalide */
function getJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (error) {
    return fallback;
  }
}

/* Écrit une valeur sous forme JSON */
function setJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn("Impossible d'enregistrer dans le localStorage :", error);
  }
}

function removeKey(key) {
  localStorage.removeItem(key);
}

/* --- Réservations --- */
function getBookings() {
  return getJSON(STORAGE_KEYS.bookings, []);
}

function saveBooking(booking) {
  const bookings = getBookings();
  bookings.unshift(booking); // la plus récente en premier
  setJSON(STORAGE_KEYS.bookings, bookings);
}

function findBooking(ref) {
  return getBookings().find(function (b) { return b.ref === ref; });
}

function updateBookingStatus(ref, status) {
  const bookings = getBookings().map(function (b) {
    if (b.ref === ref) b.status = status;
    return b;
  });
  setJSON(STORAGE_KEYS.bookings, bookings);
}
