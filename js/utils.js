/* =========================================================
   StayFinder — utils.js
   Fonctions utilitaires réutilisées par toutes les pages :
   formatage, dates, paramètres d'URL, étoiles, calcul de prix, toasts.
   ========================================================= */

/* ---------- Formatage ---------- */

/* 12500 -> "12 500 MRU" */
function formatPrice(amount) {
  return new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(amount) + " MRU";
}

/* "2027-03-14" -> "dim. 14 mars 2027" */
function formatDate(iso, withWeekday) {
  if (!iso) return "—";
  const options = { day: "numeric", month: "long", year: "numeric" };
  if (withWeekday !== false) options.weekday = "short";
  return parseISODate(iso).toLocaleDateString("fr-FR", options);
}

/* Échappe le texte saisi par l'utilisateur avant insertion dans le HTML */
function escapeHTML(text) {
  return String(text).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

/* Met en minuscules et retire les accents : "Dubaï" -> "dubai" */
function normalize(text) {
  return String(text || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}

/* ---------- Dates ---------- */

/* Date locale (pas UTC) à partir d'une chaîne "AAAA-MM-JJ" */
function parseISODate(iso) {
  const parts = iso.split("-").map(Number);
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

function toISODate(date) {
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return date.getFullYear() + "-" + m + "-" + d;
}

function todayISO() {
  return toISODate(new Date());
}

function addDaysISO(iso, days) {
  const date = parseISODate(iso);
  date.setDate(date.getDate() + days);
  return toISODate(date);
}

/* Nombre de nuits entre deux dates ISO */
function nightsBetween(checkIn, checkOut) {
  if (!checkIn || !checkOut) return 0;
  const ms = parseISODate(checkOut) - parseISODate(checkIn);
  return Math.round(ms / 86400000);
}

/* Valide une période de séjour. Renvoie un message d'erreur ou "" si tout est correct. */
function validateDateRange(checkIn, checkOut) {
  if (!checkIn) return "Veuillez choisir une date d'arrivée.";
  if (!checkOut) return "Veuillez choisir une date de départ.";
  if (checkIn < todayISO()) return "La date d'arrivée ne peut pas être dans le passé.";
  const nights = nightsBetween(checkIn, checkOut);
  if (nights < 1) return "La date de départ doit être après la date d'arrivée.";
  if (nights > 30) return "La durée maximale d'un séjour est de 30 nuits.";
  return "";
}

/* Empêche de choisir un départ avant l'arrivée (attributs min des champs date) */
function linkDateInputs(checkInInput, checkOutInput) {
  checkInInput.min = todayISO();
  function sync() {
    if (checkInInput.value) {
      const minOut = addDaysISO(checkInInput.value, 1);
      checkOutInput.min = minOut;
      if (checkOutInput.value && checkOutInput.value < minOut) checkOutInput.value = minOut;
    } else {
      checkOutInput.min = addDaysISO(todayISO(), 1);
    }
  }
  checkInInput.addEventListener("change", sync);
  sync();
}

/* ---------- URL ---------- */

function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

/* ---------- Affichage ---------- */

/* Étoiles de classement de l'hôtel (1 à 5) */
function renderStars(count) {
  let html = "";
  for (let i = 0; i < count; i++) html += '<i class="bi bi-star-fill" aria-hidden="true"></i>';
  return '<span class="sf-stars" aria-label="' + count + ' étoiles">' + html + "</span>";
}

/* Qualificatif associé à la note sur 10 */
function ratingLabel(rating) {
  if (rating >= 9) return "Exceptionnel";
  if (rating >= 8.5) return "Superbe";
  if (rating >= 8) return "Très bien";
  return "Bien";
}

/* Nombre d'avis, ou origine des informations pour les hôtels réels (sans avis) */
function reviewsText(hotel, word) {
  if (hotel.reviews > 0) return hotel.reviews + " " + word;
  return hotel.source ? "Note indicative · source " + hotel.source : "Note indicative";
}

function getHotelById(id) {
  return HOTELS.find(function (h) { return h.id === id; });
}

function getRoomById(hotel, roomId) {
  return hotel ? hotel.rooms.find(function (r) { return r.id === roomId; }) : undefined;
}

/* Prix par nuit après réduction éventuelle */
function discountedPrice(price, discount) {
  return Math.round(price * (1 - (discount || 0) / 100));
}

/* ---------- Calcul du prix d'une réservation ----------
   Utilisé par la page détails (estimation) et la page réservation (total final).
   Règles : sous-total = prix × nuits × chambres ; réduction de l'offre ;
   petit-déjeuner optionnel ; taxe de séjour 5 % ; frais de service fixes. */
function calculateBookingPrice(params) {
  const nights = params.nights;
  const subtotal = params.pricePerNight * nights * params.rooms;
  const discountAmount = Math.round(subtotal * (params.discount || 0) / 100);
  const breakfast = params.breakfast ? PRICING.breakfastPerGuest * params.guests * nights : 0;
  const taxes = Math.round((subtotal - discountAmount) * PRICING.cityTaxRate);
  const serviceFee = nights > 0 ? PRICING.serviceFee : 0;
  return {
    nights: nights,
    subtotal: subtotal,
    discountAmount: discountAmount,
    breakfast: breakfast,
    taxes: taxes,
    serviceFee: serviceFee,
    total: subtotal - discountAmount + breakfast + taxes + serviceFee
  };
}

/* ---------- Toast Bootstrap (notifications) ---------- */
function showToast(message, type) {
  let container = document.getElementById("sf-toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "sf-toast-container";
    container.className = "toast-container position-fixed bottom-0 end-0 p-3";
    document.body.appendChild(container);
  }
  const icon = type === "error" ? "bi-exclamation-circle" : "bi-check-circle";
  const toast = document.createElement("div");
  toast.className = "toast sf-toast sf-toast-" + (type || "success");
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  toast.innerHTML =
    '<div class="d-flex align-items-center">' +
    '<div class="toast-body"><i class="bi ' + icon + ' me-2"></i>' + escapeHTML(message) + "</div>" +
    '<button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Fermer"></button>' +
    "</div>";
  container.appendChild(toast);
  const bsToast = new bootstrap.Toast(toast, { delay: 2800 });
  toast.addEventListener("hidden.bs.toast", function () { toast.remove(); });
  bsToast.show();
}
