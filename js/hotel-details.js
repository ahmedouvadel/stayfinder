/* =========================================================
   StayFinder — hotel-details.js
   Page détails : contenu généré dynamiquement à partir de ?id=,
   galerie interactive (lightbox), liste des chambres,
   formulaire de dates avec calcul du prix en temps réel.
   ========================================================= */

let currentHotel = null;
let galleryIndex = 0;
let lightboxModal = null;

document.addEventListener("DOMContentLoaded", function () {
  currentHotel = getHotelById(getQueryParam("id"));

  if (!currentHotel) {
    document.getElementById("hotelContent").classList.add("d-none");
    document.getElementById("hotelNotFound").classList.remove("d-none");
    return;
  }

  document.title = currentHotel.name + " à " + currentHotel.city + " | StayFinder";
  renderHeader();
  renderGallery();
  renderDescription();
  renderRooms();
  renderSimilarHotels();
  initBookingForm();
  initLightbox();
  observeReveal();
});

/* ---------- En-tête ---------- */
function renderHeader() {
  const h = currentHotel;
  document.getElementById("breadcrumbCity").textContent = h.city;
  document.getElementById("breadcrumbCity").href = "hotels.html?dest=" + encodeURIComponent(h.city);
  document.getElementById("breadcrumbHotel").textContent = h.name;

  document.getElementById("hotelHeader").innerHTML =
    "<div>" +
      '<div class="d-flex align-items-center gap-2 flex-wrap mb-2">' +
        '<span class="sf-category">' + h.category + "</span>" + renderStars(h.stars) +
        (h.discount ? '<span class="sf-badge-offer position-static">Offre -' + h.discount + " %</span>" : "") +
      "</div>" +
      '<h1 class="sf-page-title mb-2">' + escapeHTML(h.name) + "</h1>" +
      '<p class="text-muted mb-0"><i class="bi bi-geo-alt"></i> ' + (h.address && h.address !== h.city ? h.address + ", " : "") + h.city + ", " + h.country + "</p>" +
    "</div>" +
    '<div class="d-flex align-items-center gap-3">' +
      '<div class="sf-rating-block">' +
        '<span class="sf-rating sf-rating--lg">' + h.rating.toFixed(1) + "</span>" +
        "<span><strong>" + ratingLabel(h.rating) + "</strong><br><small class=\"text-muted\">" + reviewsText(h, "avis vérifiés") + "</small></span>" +
      "</div>" +
      '<button type="button" class="btn btn-sf-outline sf-fav-btn sf-fav-btn--text' + (isFavorite(h.id) ? " is-active" : "") + '" data-favorite="' + h.id + '">' +
        '<i class="bi ' + (isFavorite(h.id) ? "bi-heart-fill" : "bi-heart") + '" aria-hidden="true"></i> ' +
        '<span class="sf-fav-text">' + (isFavorite(h.id) ? "Dans vos favoris" : "Ajouter aux favoris") + "</span>" +
      "</button>" +
    "</div>";

  // Hôtels réels : rappel de l'origine des informations et du caractère indicatif des prix
  if (h.source) {
    document.getElementById("hotelHeader").insertAdjacentHTML("afterend",
      '<p class="sf-notice mb-4"><i class="bi bi-info-circle" aria-hidden="true"></i><span>Nom, description, équipements et photos issus de la fiche ' + h.source + ' de cet hôtel. Note, chambres, prix et disponibilités sont indicatifs (démonstration) : aucune réservation réelle n\'est effectuée.</span></p>');
  }
}

/* ---------- Galerie (grille de 5 photos) ---------- */
function renderGallery() {
  const gallery = document.getElementById("hotelGallery");
  // La grille affiche 5 photos au maximum ; la lightbox les montre toutes
  const shown = currentHotel.images.slice(0, 5);
  gallery.innerHTML = shown.map(function (src, i) {
    return '<button type="button" class="sf-gallery__item' + (i === 0 ? " sf-gallery__item--main" : "") + '" data-index="' + i + '"' +
      ' aria-label="Agrandir la photo ' + (i + 1) + '">' +
      '<img src="' + src + '" alt="' + escapeHTML(currentHotel.name) + " — photo " + (i + 1) + '"' + (i > 0 ? ' loading="lazy"' : "") + ">" +
      (i === shown.length - 1 ? '<span class="sf-gallery__more"><i class="bi bi-grid-3x3-gap"></i> Voir les ' + currentHotel.images.length + " photos</span>" : "") +
      "</button>";
  }).join("");
  gallery.addEventListener("click", function (event) {
    const item = event.target.closest("[data-index]");
    if (item) openLightbox(Number(item.dataset.index));
  });
}

/* ---------- Lightbox (modal Bootstrap + navigation) ---------- */
function initLightbox() {
  const modalEl = document.getElementById("galleryModal");
  lightboxModal = new bootstrap.Modal(modalEl);

  document.getElementById("lightboxThumbs").innerHTML = currentHotel.images.map(function (src, i) {
    return '<button type="button" data-thumb="' + i + '" aria-label="Photo ' + (i + 1) + '"><img src="' + src + '" alt=""></button>';
  }).join("");

  document.getElementById("lightboxPrev").addEventListener("click", function () { showImage(galleryIndex - 1); });
  document.getElementById("lightboxNext").addEventListener("click", function () { showImage(galleryIndex + 1); });
  document.getElementById("lightboxThumbs").addEventListener("click", function (event) {
    const thumb = event.target.closest("[data-thumb]");
    if (thumb) showImage(Number(thumb.dataset.thumb));
  });

  // Navigation au clavier (flèches) quand la lightbox est ouverte
  document.addEventListener("keydown", function (event) {
    if (!modalEl.classList.contains("show")) return;
    if (event.key === "ArrowLeft") showImage(galleryIndex - 1);
    if (event.key === "ArrowRight") showImage(galleryIndex + 1);
  });

  // Balayage tactile (mobile)
  let touchStartX = 0;
  const stage = document.getElementById("lightboxStage");
  stage.addEventListener("touchstart", function (e) { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
  stage.addEventListener("touchend", function (e) {
    const delta = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 40) showImage(galleryIndex + (delta < 0 ? 1 : -1));
  });
}

function openLightbox(index) {
  showImage(index);
  lightboxModal.show();
}

function showImage(index) {
  const total = currentHotel.images.length;
  galleryIndex = (index + total) % total; // navigation circulaire
  const img = document.getElementById("lightboxImage");
  img.classList.remove("is-loaded");
  img.src = currentHotel.images[galleryIndex];
  img.alt = currentHotel.name + " — photo " + (galleryIndex + 1);
  img.onload = function () { img.classList.add("is-loaded"); };
  document.getElementById("lightboxCounter").textContent = (galleryIndex + 1) + " / " + total;
  document.querySelectorAll("#lightboxThumbs [data-thumb]").forEach(function (t) {
    t.classList.toggle("active", Number(t.dataset.thumb) === galleryIndex);
  });
}

/* ---------- Description et équipements ---------- */
function renderDescription() {
  const h = currentHotel;
  document.getElementById("hotelDescription").textContent = h.description;
  document.getElementById("hotelFacilities").innerHTML = h.facilities.map(function (key) {
    const f = FACILITIES[key];
    return '<li><i class="bi ' + f.icon + '" aria-hidden="true"></i> ' + f.label + "</li>";
  }).join("");
}

/* ---------- Chambres ---------- */
function renderRooms() {
  const h = currentHotel;
  document.getElementById("roomsList").innerHTML = h.rooms.map(function (room) {
    const price = discountedPrice(room.pricePerNight, h.discount);
    const availability = room.available <= 2
      ? '<span class="sf-availability sf-availability--low"><i class="bi bi-exclamation-circle"></i> Plus que ' + room.available + " disponible" + (room.available > 1 ? "s" : "") + "</span>"
      : '<span class="sf-availability"><i class="bi bi-check-circle"></i> ' + room.available + " chambres disponibles</span>";
    return (
      '<article class="sf-room reveal" id="room-' + room.id + '">' +
        '<img class="sf-room__img" src="' + room.image + '" alt="' + escapeHTML(room.name) + '" loading="lazy">' +
        '<div class="sf-room__body">' +
          '<h3 class="sf-room__title">' + escapeHTML(room.name) + "</h3>" +
          '<ul class="sf-room__specs">' +
            '<li><i class="bi bi-people"></i> ' + room.capacity + " personne" + (room.capacity > 1 ? "s" : "") + " max.</li>" +
            '<li><i class="bi bi-moon-stars"></i> ' + room.beds + "</li>" +
            '<li><i class="bi bi-arrows-angle-expand"></i> ' + room.size + " m²</li>" +
          "</ul>" +
          '<div class="sf-room__amenities">' + room.amenities.map(function (a) { return '<span class="sf-tag">' + a + "</span>"; }).join("") + "</div>" +
          availability +
        "</div>" +
        '<div class="sf-room__aside">' +
          (h.discount ? '<s class="sf-price-old">' + formatPrice(room.pricePerNight) + "</s>" : "") +
          '<span class="sf-price">' + formatPrice(price) + '</span><span class="sf-price-unit">par nuit</span>' +
          '<button type="button" class="btn btn-sf-primary mt-2 js-choose-room" data-room="' + room.id + '">Choisir</button>' +
        "</div>" +
      "</article>"
    );
  }).join("");

  document.getElementById("roomsList").addEventListener("click", function (event) {
    const btn = event.target.closest(".js-choose-room");
    if (!btn) return;
    selectRoom(btn.dataset.room);
    document.getElementById("bookingCard").scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

function selectRoom(roomId) {
  document.getElementById("bookRoom").value = roomId;
  document.querySelectorAll(".sf-room").forEach(function (el) {
    el.classList.toggle("is-selected", el.id === "room-" + roomId);
  });
  updateEstimate();
}

/* ---------- Formulaire de réservation (carte latérale) ---------- */
function initBookingForm() {
  const h = currentHotel;
  const form = document.getElementById("bookingForm");
  const roomSelect = document.getElementById("bookRoom");
  const checkIn = document.getElementById("bookCheckIn");
  const checkOut = document.getElementById("bookCheckOut");
  const guests = document.getElementById("bookGuests");
  const rooms = document.getElementById("bookRooms");

  roomSelect.innerHTML = h.rooms.map(function (r) {
    return '<option value="' + r.id + '">' + r.name + " — " + formatPrice(discountedPrice(r.pricePerNight, h.discount)) + "</option>";
  }).join("");

  // Pré-remplissage : paramètres d'URL > recherche mémorisée > valeurs par défaut
  const saved = getSavedSearch();
  const inParam = getQueryParam("in") || saved.checkIn;
  checkIn.value = inParam && inParam >= todayISO() ? inParam : addDaysISO(todayISO(), 1);
  const outParam = getQueryParam("out") || saved.checkOut;
  checkOut.value = outParam && outParam > checkIn.value ? outParam : addDaysISO(checkIn.value, 2);
  guests.value = getQueryParam("guests") || saved.guests || 2;
  rooms.value = getQueryParam("rooms") || saved.rooms || 1;
  linkDateInputs(checkIn, checkOut);

  // Chambre par défaut : la première qui convient au nombre de voyageurs
  const fitting = h.rooms.find(function (r) { return r.capacity * Number(rooms.value) >= Number(guests.value); });
  selectRoom((fitting || h.rooms[0]).id);

  form.addEventListener("input", updateEstimate);
  form.addEventListener("change", updateEstimate);
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const state = readBookingForm();
    const error = validateBooking(state);
    if (error) {
      showBookingError(error);
      return;
    }
    // On mémorise la sélection, puis on passe à l'étape de réservation
    setJSON(STORAGE_KEYS.pendingBooking, {
      hotelId: h.id,
      roomId: state.room.id,
      checkIn: state.checkIn,
      checkOut: state.checkOut,
      guests: state.guests,
      rooms: state.rooms
    });
    saveSearch(Object.assign(getSavedSearch(), { checkIn: state.checkIn, checkOut: state.checkOut, guests: state.guests, rooms: state.rooms }));
    window.location.href = "reservation.html";
  });

  // Barre mobile « Réserver »
  document.getElementById("mobileBarPrice").textContent = formatPrice(discountedPrice(h.pricePerNight, h.discount));
  document.getElementById("mobileBarBtn").addEventListener("click", function () {
    document.getElementById("bookingCard").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  updateEstimate();
}

function readBookingForm() {
  return {
    room: getRoomById(currentHotel, document.getElementById("bookRoom").value),
    checkIn: document.getElementById("bookCheckIn").value,
    checkOut: document.getElementById("bookCheckOut").value,
    guests: parseInt(document.getElementById("bookGuests").value, 10) || 0,
    rooms: parseInt(document.getElementById("bookRooms").value, 10) || 0
  };
}

/* Règles métier : dates, capacité et disponibilité */
function validateBooking(state) {
  const dateError = validateDateRange(state.checkIn, state.checkOut);
  if (dateError) return dateError;
  if (state.guests < 1) return "Indiquez au moins un voyageur.";
  if (state.rooms < 1) return "Indiquez au moins une chambre.";
  if (state.rooms > state.guests) return "Le nombre de chambres ne peut pas dépasser le nombre de voyageurs.";
  if (state.rooms > state.room.available) return "Seulement " + state.room.available + " « " + state.room.name + " » disponible(s).";
  if (state.room.capacity * state.rooms < state.guests) {
    return "Capacité insuffisante : " + state.rooms + " × " + state.room.name + " = " + (state.room.capacity * state.rooms) +
      " personne(s) max. Ajoutez une chambre ou choisissez une chambre plus grande.";
  }
  return "";
}

function showBookingError(message) {
  const box = document.getElementById("bookingError");
  box.textContent = message;
  box.classList.toggle("d-none", !message);
}

/* Estimation en temps réel du prix total */
function updateEstimate() {
  const state = readBookingForm();
  document.querySelectorAll(".sf-room").forEach(function (el) {
    el.classList.toggle("is-selected", state.room && el.id === "room-" + state.room.id);
  });
  const error = validateBooking(state);
  showBookingError(error);

  const summary = document.getElementById("bookingEstimate");
  const submit = document.getElementById("bookSubmit");
  submit.disabled = !!error;
  if (error) {
    summary.innerHTML = "";
    return;
  }
  const unit = discountedPrice(state.room.pricePerNight, currentHotel.discount);
  const price = calculateBookingPrice({
    pricePerNight: state.room.pricePerNight, nights: nightsBetween(state.checkIn, state.checkOut),
    rooms: state.rooms, guests: state.guests, discount: currentHotel.discount, breakfast: false
  });
  summary.innerHTML =
    '<div class="sf-line"><span>' + formatPrice(unit) + " × " + price.nights + " nuit" + (price.nights > 1 ? "s" : "") +
      (state.rooms > 1 ? " × " + state.rooms + " ch." : "") + "</span><span>" + formatPrice(price.subtotal - price.discountAmount) + "</span></div>" +
    '<div class="sf-line"><span>Taxe de séjour (5 %)</span><span>' + formatPrice(price.taxes) + "</span></div>" +
    '<div class="sf-line"><span>Frais de service</span><span>' + formatPrice(price.serviceFee) + "</span></div>" +
    '<div class="sf-line sf-line--total"><span>Total estimé</span><span>' + formatPrice(price.total) + "</span></div>";
}

/* ---------- Hôtels similaires (même ville, sinon même catégorie) ---------- */
function renderSimilarHotels() {
  const h = currentHotel;
  let similar = HOTELS.filter(function (o) { return o.id !== h.id && o.city === h.city; });
  if (similar.length < 3) {
    similar = similar.concat(HOTELS.filter(function (o) {
      return o.id !== h.id && o.city !== h.city && o.category === h.category;
    }));
  }
  if (similar.length < 3) {
    similar = similar.concat(HOTELS.filter(function (o) {
      return o.id !== h.id && similar.indexOf(o) === -1;
    }).sort(function (a, b) { return b.rating - a.rating; }));
  }
  document.getElementById("similarHotels").innerHTML = similar.slice(0, 3).map(function (o) {
    return '<div class="col-12 col-md-6 col-lg-4 reveal">' + hotelCardHTML(o) + "</div>";
  }).join("");
}
