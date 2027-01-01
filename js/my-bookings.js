/* =========================================================
   StayFinder — my-bookings.js
   Page « Mes réservations » : liste des réservations de
   démonstration (annulation possible) et des hôtels favoris.
   ========================================================= */

let cancelModal = null;
let refToCancel = null;

document.addEventListener("DOMContentLoaded", function () {
  cancelModal = new bootstrap.Modal(document.getElementById("cancelModal"));

  renderBookings();
  renderFavorites();

  // Ouvre directement l'onglet favoris via mes-reservations.html#favoris
  openTabFromHash();
  window.addEventListener("hashchange", openTabFromHash);

  document.getElementById("bookingsList").addEventListener("click", function (event) {
    const btn = event.target.closest("[data-cancel]");
    if (!btn) return;
    refToCancel = btn.dataset.cancel;
    document.getElementById("cancelRef").textContent = refToCancel;
    cancelModal.show();
  });

  document.getElementById("confirmCancel").addEventListener("click", function () {
    updateBookingStatus(refToCancel, "annulée");
    cancelModal.hide();
    renderBookings();
    updateBookingsCounter(); // met à jour le compteur de la navbar
    showToast("Réservation " + refToCancel + " annulée.");
  });

  // Si un favori est retiré depuis cette page, on rafraîchit la liste
  document.addEventListener("favorites:changed", renderFavorites);
});

function openTabFromHash() {
  const tabId = window.location.hash === "#favoris" ? "favorites-tab" : "bookings-tab";
  bootstrap.Tab.getOrCreateInstance(document.getElementById(tabId)).show();
}

function renderBookings() {
  const bookings = getBookings();
  const list = document.getElementById("bookingsList");
  document.getElementById("bookingsTabCount").textContent = bookings.length;

  if (bookings.length === 0) {
    list.innerHTML = emptyState("bi-calendar-x", "Aucune réservation pour le moment",
      "Vos réservations de démonstration apparaîtront ici.", "hotels.html", "Trouver un hôtel");
    return;
  }

  const today = todayISO();
  list.innerHTML = bookings.map(function (b) {
    const hotel = getHotelById(b.hotelId);
    const cancelled = b.status === "annulée";
    const past = b.checkOut < today;
    const status = cancelled ? '<span class="badge text-bg-secondary">Annulée</span>'
      : past ? '<span class="badge text-bg-light border">Séjour terminé</span>'
      : '<span class="badge text-bg-success">Confirmée</span>';
    return (
      '<article class="sf-booking-item' + (cancelled ? " is-cancelled" : "") + '">' +
        (hotel ? '<img src="' + hotel.images[0] + '" alt="' + escapeHTML(b.hotelName) + '" loading="lazy">' : "") +
        '<div class="sf-booking-item__body">' +
          '<div class="d-flex flex-wrap gap-2 align-items-center mb-1">' + status +
            '<span class="sf-ref">' + b.ref + "</span></div>" +
          '<h2 class="h5 mb-1">' + escapeHTML(b.hotelName) + "</h2>" +
          '<p class="text-muted mb-2"><i class="bi bi-geo-alt"></i> ' + b.city + " · " + escapeHTML(b.roomName) + "</p>" +
          '<p class="mb-0"><i class="bi bi-calendar3"></i> ' + formatDate(b.checkIn, false) + " → " + formatDate(b.checkOut, false) +
            " · " + b.nights + " nuit" + (b.nights > 1 ? "s" : "") + " · " + b.guests + " voyageur" + (b.guests > 1 ? "s" : "") + "</p>" +
        "</div>" +
        '<div class="sf-booking-item__aside">' +
          '<span class="sf-price">' + formatPrice(b.total) + "</span>" +
          '<a class="btn btn-sf-dark btn-sm" href="confirmation.html?ref=' + encodeURIComponent(b.ref) + '">Voir le détail</a>' +
          (!cancelled && !past ? '<button type="button" class="btn btn-link btn-sm text-danger" data-cancel="' + b.ref + '">Annuler</button>' : "") +
        "</div>" +
      "</article>"
    );
  }).join("");
}

function renderFavorites() {
  const favorites = getFavorites().map(getHotelById).filter(Boolean);
  const list = document.getElementById("favoritesList");
  document.getElementById("favoritesTabCount").textContent = favorites.length;

  if (favorites.length === 0) {
    list.innerHTML = '<div class="col-12">' + emptyState("bi-heart", "Aucun favori",
      "Touchez le cœur d'un hôtel pour le retrouver ici.", "hotels.html", "Explorer les hôtels") + "</div>";
    return;
  }
  list.innerHTML = favorites.map(function (h) {
    return '<div class="col-12 col-md-6 col-lg-4">' + hotelCardHTML(h) + "</div>";
  }).join("");
}

function emptyState(icon, title, text, href, cta) {
  return '<div class="sf-empty-state"><i class="bi ' + icon + '" aria-hidden="true"></i><h2>' + title + "</h2><p>" + text + "</p>" +
    '<a class="btn btn-sf-primary" href="' + href + '">' + cta + "</a></div>";
}
