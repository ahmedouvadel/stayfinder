/* =========================================================
   StayFinder — reservation.js
   Récapitulatif de la sélection, calcul automatique du total,
   validation du formulaire client et création de la réservation
   de démonstration (enregistrée dans le localStorage).
   ========================================================= */

let pending = null;
let hotel = null;
let room = null;

const PAYMENT_LABELS = {
  card: "Carte bancaire (démonstration)",
  mobile: "Paiement mobile Bankily / Masrvi (démonstration)",
  hotel: "Paiement à l'hôtel"
};

document.addEventListener("DOMContentLoaded", function () {
  pending = getJSON(STORAGE_KEYS.pendingBooking, null);
  hotel = pending ? getHotelById(pending.hotelId) : null;
  room = hotel ? getRoomById(hotel, pending.roomId) : null;

  // Aucune sélection (ou sélection expirée) : on invite à choisir un hôtel
  if (!pending || !hotel || !room || validateDateRange(pending.checkIn, pending.checkOut)) {
    document.getElementById("reservationContent").classList.add("d-none");
    document.getElementById("reservationEmpty").classList.remove("d-none");
    return;
  }

  renderSelection();
  renderPrice();
  initForm();
});

/* ---------- Récapitulatif ---------- */
function renderSelection() {
  const nights = nightsBetween(pending.checkIn, pending.checkOut);
  document.getElementById("summaryHotel").innerHTML =
    '<img src="' + hotel.images[0] + '" alt="' + escapeHTML(hotel.name) + '">' +
    "<div>" +
      '<p class="sf-eyebrow mb-1">' + hotel.city + ", " + hotel.country + "</p>" +
      '<h2 class="h5 mb-1">' + escapeHTML(hotel.name) + "</h2>" +
      '<div class="d-flex align-items-center gap-2">' + renderStars(hotel.stars) +
        '<span class="sf-rating">' + hotel.rating.toFixed(1) + "</span></div>" +
    "</div>";

  document.getElementById("summaryDetails").innerHTML =
    dl("Chambre", escapeHTML(room.name) + '<br><small class="text-muted">' + room.beds + " · " + room.size + " m²</small>") +
    dl("Arrivée", formatDate(pending.checkIn) + '<br><small class="text-muted">à partir de 14h00</small>') +
    dl("Départ", formatDate(pending.checkOut) + '<br><small class="text-muted">avant 12h00</small>') +
    dl("Durée", nights + " nuit" + (nights > 1 ? "s" : "")) +
    dl("Voyageurs", pending.guests + " personne" + (pending.guests > 1 ? "s" : "") + " · " + pending.rooms + " chambre" + (pending.rooms > 1 ? "s" : ""));

  const back = new URLSearchParams({ id: hotel.id, in: pending.checkIn, out: pending.checkOut, guests: pending.guests, rooms: pending.rooms });
  document.getElementById("editSelection").href = "hotel-details.html?" + back.toString();
}

function dl(label, value) {
  return '<dl class="sf-dl"><dt>' + label + "</dt><dd>" + value + "</dd></dl>";
}

/* ---------- Calcul du prix (recalculé à chaque changement d'option) ---------- */
function currentPrice() {
  return calculateBookingPrice({
    pricePerNight: room.pricePerNight,
    nights: nightsBetween(pending.checkIn, pending.checkOut),
    rooms: pending.rooms,
    guests: pending.guests,
    discount: hotel.discount,
    breakfast: document.getElementById("optBreakfast").checked
  });
}

function renderPrice() {
  const p = currentPrice();
  const lines = [
    line(formatPrice(room.pricePerNight) + " × " + p.nights + " nuit" + (p.nights > 1 ? "s" : "") + (pending.rooms > 1 ? " × " + pending.rooms + " chambres" : ""), formatPrice(p.subtotal))
  ];
  if (p.discountAmount) lines.push(line("Offre spéciale (-" + hotel.discount + " %)", "- " + formatPrice(p.discountAmount), "sf-line--discount"));
  if (p.breakfast) lines.push(line("Petit-déjeuner (" + pending.guests + " pers. × " + p.nights + " nuits)", formatPrice(p.breakfast)));
  lines.push(line("Taxe de séjour (5 %)", formatPrice(p.taxes)));
  lines.push(line("Frais de service", formatPrice(p.serviceFee)));
  lines.push(line("Total à payer", formatPrice(p.total), "sf-line--total"));
  document.getElementById("priceBreakdown").innerHTML = lines.join("");
  document.getElementById("breakfastPrice").textContent = formatPrice(PRICING.breakfastPerGuest);
  document.getElementById("submitTotal").textContent = formatPrice(p.total);
}

function line(label, value, extraClass) {
  return '<div class="sf-line ' + (extraClass || "") + '"><span>' + label + "</span><span>" + value + "</span></div>";
}

/* ---------- Validation du formulaire ---------- */

/* Chaque champ a une règle et un message d'erreur explicite */
const RULES = {
  fullName: {
    test: function (v) { return /^[A-Za-zÀ-ÖØ-öø-ÿ' -]{3,60}$/.test(v.trim()) && v.trim().indexOf(" ") > 0; },
    message: "Indiquez votre prénom et votre nom (lettres uniquement)."
  },
  email: {
    test: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); },
    message: "Adresse e-mail invalide (ex. nom@exemple.com)."
  },
  phone: {
    // Mauritanie : +222 suivi de 8 chiffres commençant par 2, 3 ou 4 ; ou numéro international de 8 à 15 chiffres
    test: function (v) {
      const digits = v.replace(/[\s.-]/g, "");
      return /^(\+222)?[234]\d{7}$/.test(digits) || /^\+\d{8,15}$/.test(digits);
    },
    message: "Numéro invalide. Exemple : +222 36 12 34 56."
  },
  requests: {
    test: function (v) { return v.length <= 300; },
    message: "300 caractères maximum."
  }
};

function validateField(input) {
  const rule = RULES[input.name];
  if (!rule) return true;
  const valid = rule.test(input.value);
  input.classList.toggle("is-invalid", !valid);
  input.classList.toggle("is-valid", valid && input.value !== "");
  const feedback = document.getElementById(input.id + "Feedback");
  if (feedback) feedback.textContent = valid ? "" : rule.message;
  return valid;
}

function initForm() {
  const form = document.getElementById("reservationForm");
  const requests = document.getElementById("requests");
  const counter = document.getElementById("requestsCounter");
  const terms = document.getElementById("terms");

  document.getElementById("optBreakfast").addEventListener("change", renderPrice);

  // Pré-remplissage avec la dernière réservation (gain de temps pour l'utilisateur)
  const last = getBookings()[0];
  if (last && last.customer) {
    form.fullName.value = last.customer.name;
    form.email.value = last.customer.email;
    form.phone.value = last.customer.phone;
  }

  // Validation au fil de la saisie (après la première sortie du champ)
  ["fullName", "email", "phone"].forEach(function (name) {
    const input = form[name];
    input.addEventListener("blur", function () { if (input.value) validateField(input); });
    input.addEventListener("input", function () { if (input.classList.contains("is-invalid")) validateField(input); });
  });

  requests.addEventListener("input", function () {
    counter.textContent = requests.value.length + " / 300";
    validateField(requests);
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const fields = ["fullName", "email", "phone", "requests"].map(function (n) { return form[n]; });
    const allValid = fields.map(validateField).every(Boolean);

    const payment = form.querySelector("input[name=payment]:checked");
    document.getElementById("paymentFeedback").classList.toggle("d-block", !payment);
    terms.classList.toggle("is-invalid", !terms.checked);

    if (!allValid || !payment || !terms.checked) {
      const firstInvalid = form.querySelector(".is-invalid") || form.querySelector("input[name=payment]");
      if (firstInvalid) firstInvalid.focus();
      showToast("Merci de corriger les champs signalés.", "error");
      return;
    }
    createBooking(form, payment.value);
  });

  terms.addEventListener("change", function () { terms.classList.toggle("is-invalid", !terms.checked); });
  form.querySelectorAll("input[name=payment]").forEach(function (radio) {
    radio.addEventListener("change", function () { document.getElementById("paymentFeedback").classList.remove("d-block"); });
  });
}

/* ---------- Création de la réservation ---------- */

/* Référence unique lisible, ex. SF-2027-7K4Q9D (sans caractères ambigus 0/O, 1/I) */
function generateReference() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let ref;
  do {
    let code = "";
    for (let i = 0; i < 6; i++) code += chars.charAt(Math.floor(Math.random() * chars.length));
    ref = "SF-" + new Date().getFullYear() + "-" + code;
  } while (findBooking(ref));
  return ref;
}

function createBooking(form, paymentMethod) {
  const price = currentPrice();
  const booking = {
    ref: generateReference(),
    hotelId: hotel.id,
    hotelName: hotel.name,
    city: hotel.city,
    country: hotel.country,
    roomId: room.id,
    roomName: room.name,
    checkIn: pending.checkIn,
    checkOut: pending.checkOut,
    nights: price.nights,
    guests: pending.guests,
    rooms: pending.rooms,
    pricePerNight: room.pricePerNight,
    discount: hotel.discount,
    breakfast: price.breakfast > 0,
    price: price,
    total: price.total,
    customer: {
      name: form.fullName.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
      requests: form.requests.value.trim()
    },
    payment: paymentMethod,
    paymentLabel: PAYMENT_LABELS[paymentMethod],
    createdAt: new Date().toISOString(),
    status: "confirmée"
  };

  // Petit délai pour montrer l'état « en cours » (simulation, aucun paiement réel)
  const submit = document.getElementById("submitBtn");
  submit.disabled = true;
  submit.innerHTML = '<span class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>Confirmation en cours…';

  setTimeout(function () {
    saveBooking(booking);
    removeKey(STORAGE_KEYS.pendingBooking);
    window.location.href = "confirmation.html?ref=" + encodeURIComponent(booking.ref);
  }, 900);
}
