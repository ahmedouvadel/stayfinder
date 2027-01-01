/* =========================================================
   StayFinder — main.js
   1) Éléments communs à toutes les pages : navbar, footer, animations,
      carte d'hôtel réutilisable, mémorisation de la recherche.
   2) Page d'accueil : formulaire de recherche, destinations,
      hôtels en vedette, offres, avis clients, newsletter.
   ========================================================= */

/* ---------- Recherche mémorisée ---------- */

function getSavedSearch() {
  return getJSON(STORAGE_KEYS.search, {});
}

function saveSearch(search) {
  setJSON(STORAGE_KEYS.search, search);
}

/* Construit l'URL de la page détails en conservant les dates et voyageurs choisis */
function detailsURL(hotelId) {
  const s = getSavedSearch();
  const params = new URLSearchParams({ id: hotelId });
  if (s.checkIn) params.set("in", s.checkIn);
  if (s.checkOut) params.set("out", s.checkOut);
  if (s.guests) params.set("guests", s.guests);
  if (s.rooms) params.set("rooms", s.rooms);
  return "hotel-details.html?" + params.toString();
}

/* ---------- Carte d'hôtel réutilisable (accueil, liste, favoris) ---------- */

function hotelCardHTML(hotel, variant) {
  const hasDiscount = hotel.discount > 0;
  const price = discountedPrice(hotel.pricePerNight, hotel.discount);
  const facilities = hotel.facilities.slice(0, 5).map(function (key) {
    const f = FACILITIES[key];
    return '<li title="' + f.label + '"><i class="bi ' + f.icon + '" aria-hidden="true"></i><span class="visually-hidden">' + f.label + "</span></li>";
  }).join("");
  const horizontal = variant === "horizontal";

  return (
    '<article class="sf-hotel-card card h-100' + (horizontal ? " sf-hotel-card--horizontal" : "") + '">' +
      '<div class="sf-hotel-card__media">' +
        '<img src="' + hotel.images[0] + '" alt="' + escapeHTML(hotel.name) + ", " + hotel.city + '" loading="lazy">' +
        (hasDiscount ? '<span class="sf-badge-offer">-' + hotel.discount + " %</span>" : "") +
        favoriteButtonHTML(hotel.id, "sf-fav-btn--overlay") +
      "</div>" +
      '<div class="card-body d-flex flex-column">' +
        '<div class="d-flex justify-content-between align-items-start gap-2 mb-1">' +
          '<p class="sf-eyebrow mb-0"><i class="bi bi-geo-alt" aria-hidden="true"></i> ' + hotel.city + ", " + hotel.country + "</p>" +
          '<span class="sf-category">' + hotel.category + "</span>" +
        "</div>" +
        '<h3 class="sf-hotel-card__title"><a class="stretched-link" href="' + detailsURL(hotel.id) + '">' + escapeHTML(hotel.name) + "</a></h3>" +
        '<div class="d-flex align-items-center gap-2 mb-2 flex-wrap">' +
          renderStars(hotel.stars) +
          '<span class="sf-rating">' + hotel.rating.toFixed(1) + "</span>" +
          '<span class="sf-rating-label">' + ratingLabel(hotel.rating) + "</span>" +
          '<span class="text-muted small">· ' + reviewsText(hotel, "avis") + "</span>" +
        "</div>" +
        (horizontal ? '<p class="sf-hotel-card__desc">' + escapeHTML(hotel.shortDescription) + "</p>" : "") +
        '<ul class="sf-facility-icons">' + facilities + "</ul>" +
        '<div class="sf-hotel-card__footer mt-auto">' +
          "<div>" +
            '<span class="sf-price-from">À partir de</span>' +
            (hasDiscount ? '<s class="sf-price-old">' + formatPrice(hotel.pricePerNight) + "</s>" : "") +
            '<span class="sf-price">' + formatPrice(price) + '</span><span class="sf-price-unit"> / nuit</span>' +
          "</div>" +
          '<span class="btn btn-sf-dark btn-sm sf-card-cta">Voir les détails <i class="bi bi-arrow-right" aria-hidden="true"></i></span>' +
        "</div>" +
      "</div>" +
    "</article>"
  );
}

/* ---------- Animations d'apparition au défilement ---------- */

let revealObserver = null;

function observeReveal(root) {
  const elements = (root || document).querySelectorAll(".reveal:not(.is-visible)");
  if (!("IntersectionObserver" in window)) {
    elements.forEach(function (el) { el.classList.add("is-visible"); });
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
  }
  elements.forEach(function (el) { revealObserver.observe(el); });
}

/* ---------- Layout commun ---------- */

function initLayout() {
  // Lien actif de la navigation
  const page = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".sf-navbar .nav-link").forEach(function (link) {
    const href = link.getAttribute("href");
    if (href.indexOf("#") !== -1) return; // les ancres (#destinations…) ne sont pas des pages
    const target = href;
    if (target === page || (page === "hotel-details.html" && target === "hotels.html")) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });

  // Barre de navigation : ombre au défilement
  const navbar = document.querySelector(".sf-navbar");
  if (navbar) {
    const onScroll = function () { navbar.classList.toggle("is-scrolled", window.scrollY > 10); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Année du footer
  document.querySelectorAll(".sf-year").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  updateBookingsCounter();
  updateFavoritesCounter();
  initNewsletter();
  observeReveal();
}

/* Compteur de réservations actives dans la navbar */
function updateBookingsCounter() {
  const active = getBookings().filter(function (b) { return b.status !== "annulée"; }).length;
  document.querySelectorAll(".sf-booking-count").forEach(function (badge) {
    badge.textContent = active;
    badge.classList.toggle("d-none", active === 0);
  });
}

/* Newsletter (présente dans le footer de chaque page) */
function initNewsletter() {
  const form = document.getElementById("newsletterForm");
  if (!form) return;
  const input = form.querySelector("input[type=email]");
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim());
    input.classList.toggle("is-invalid", !valid);
    if (!valid) {
      input.focus();
      return;
    }
    input.classList.remove("is-invalid");
    form.reset();
    showToast("Merci ! Vous recevrez nos meilleures offres (démonstration).");
  });
  input.addEventListener("input", function () { input.classList.remove("is-invalid"); });
}

/* =========================================================
   PAGE D'ACCUEIL
   ========================================================= */

function initHomeSearch() {
  const form = document.getElementById("searchForm");
  if (!form) return;

  const destination = form.querySelector("#searchDestination");
  const checkIn = form.querySelector("#searchCheckIn");
  const checkOut = form.querySelector("#searchCheckOut");
  const guests = form.querySelector("#searchGuests");
  const rooms = form.querySelector("#searchRooms");
  const error = document.getElementById("searchError");

  // Suggestions de destinations (datalist HTML5)
  const datalist = document.getElementById("destinationList");
  const cities = Array.from(new Set(HOTELS.map(function (h) { return h.city; })));
  datalist.innerHTML = cities.map(function (c) { return '<option value="' + c + '">'; }).join("");

  // Valeurs par défaut : dernière recherche ou demain → dans 3 jours
  const saved = getSavedSearch();
  destination.value = saved.destination || "";
  checkIn.value = saved.checkIn && saved.checkIn >= todayISO() ? saved.checkIn : addDaysISO(todayISO(), 1);
  checkOut.value = saved.checkOut && saved.checkOut > checkIn.value ? saved.checkOut : addDaysISO(checkIn.value, 3);
  guests.value = saved.guests || 2;
  rooms.value = saved.rooms || 1;
  linkDateInputs(checkIn, checkOut);

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const message = validateDateRange(checkIn.value, checkOut.value);
    const guestsCount = parseInt(guests.value, 10);
    const roomsCount = parseInt(rooms.value, 10);
    let problem = message;
    if (!problem && roomsCount > guestsCount) problem = "Le nombre de chambres ne peut pas dépasser le nombre de voyageurs.";

    if (problem) {
      error.textContent = problem;
      error.classList.remove("d-none");
      return;
    }
    error.classList.add("d-none");

    const search = {
      destination: destination.value.trim(),
      checkIn: checkIn.value,
      checkOut: checkOut.value,
      guests: guestsCount,
      rooms: roomsCount
    };
    saveSearch(search);

    const params = new URLSearchParams({ in: search.checkIn, out: search.checkOut, guests: search.guests, rooms: search.rooms });
    if (search.destination) params.set("dest", search.destination);
    window.location.href = "hotels.html?" + params.toString();
  });
}

function renderDestinations() {
  const grid = document.getElementById("destinationsGrid");
  if (!grid) return;
  grid.innerHTML = DESTINATIONS.map(function (d, i) {
    const count = HOTELS.filter(function (h) { return h.city === d.city; }).length;
    return (
      '<a class="sf-destination reveal' + (i === 0 ? " sf-destination--large" : "") + '" href="hotels.html?dest=' + encodeURIComponent(d.city) + '">' +
        '<img src="' + d.image + '" alt="' + d.city + '" loading="lazy">' +
        '<div class="sf-destination__overlay">' +
          '<span class="sf-destination__tag">' + d.tagline + "</span>" +
          '<h3 class="sf-destination__name">' + d.city + "</h3>" +
          '<span class="sf-destination__meta">' + d.country + " · " + count + " hôtel" + (count > 1 ? "s" : "") + "</span>" +
        "</div>" +
      "</a>"
    );
  }).join("");
}

function renderFeaturedHotels() {
  const container = document.getElementById("featuredHotels");
  if (!container) return;
  const featured = HOTELS.filter(function (h) { return h.featured; })
    .sort(function (a, b) { return b.rating - a.rating; })
    .slice(0, 6);
  container.innerHTML = featured.map(function (h) {
    return '<div class="col-12 col-md-6 col-lg-4 reveal">' + hotelCardHTML(h) + "</div>";
  }).join("");
}

function renderOffers() {
  const container = document.getElementById("offersList");
  if (!container) return;
  const offers = HOTELS.filter(function (h) { return h.discount > 0; })
    .sort(function (a, b) { return b.discount - a.discount; })
    .slice(0, 3);
  container.innerHTML = offers.map(function (h) {
    return (
      '<div class="col-12 col-md-4 reveal">' +
        '<a class="sf-offer" href="' + detailsURL(h.id) + '">' +
          '<img src="' + h.images[0] + '" alt="' + escapeHTML(h.name) + '" loading="lazy">' +
          '<div class="sf-offer__content">' +
            '<span class="sf-offer__badge">-' + h.discount + " %</span>" +
            '<h3 class="sf-offer__title">' + escapeHTML(h.name) + "</h3>" +
            '<p class="sf-offer__city"><i class="bi bi-geo-alt"></i> ' + h.city + ", " + h.country + "</p>" +
            '<p class="sf-offer__price"><s>' + formatPrice(h.pricePerNight) + "</s> " +
              "<strong>" + formatPrice(discountedPrice(h.pricePerNight, h.discount)) + "</strong> / nuit</p>" +
          "</div>" +
        "</a>" +
      "</div>"
    );
  }).join("");
}

function renderTestimonials() {
  const inner = document.getElementById("testimonialsInner");
  if (!inner) return;
  inner.innerHTML = TESTIMONIALS.map(function (t, i) {
    const stars = '<i class="bi bi-star-fill"></i>'.repeat(t.rating) + '<i class="bi bi-star"></i>'.repeat(5 - t.rating);
    return (
      '<div class="carousel-item' + (i === 0 ? " active" : "") + '">' +
        '<figure class="sf-testimonial">' +
          '<div class="sf-testimonial__stars" aria-label="' + t.rating + ' sur 5">' + stars + "</div>" +
          "<blockquote><p>« " + t.text + " »</p></blockquote>" +
          '<figcaption><span class="sf-avatar">' + t.name.charAt(0) + "</span>" +
            "<span><strong>" + t.name + "</strong><br><small>" + t.city + "</small></span></figcaption>" +
        "</figure>" +
      "</div>"
    );
  }).join("");
  const indicators = document.getElementById("testimonialsIndicators");
  indicators.innerHTML = TESTIMONIALS.map(function (t, i) {
    return '<button type="button" data-bs-target="#testimonialsCarousel" data-bs-slide-to="' + i + '"' +
      (i === 0 ? ' class="active" aria-current="true"' : "") + ' aria-label="Avis ' + (i + 1) + '"></button>';
  }).join("");
}

/* Statistiques du hero calculées à partir des données */
function renderHeroStats() {
  const el = document.getElementById("heroStats");
  if (!el) return;
  const cities = new Set(HOTELS.map(function (h) { return h.city; })).size;
  const avg = HOTELS.reduce(function (sum, h) { return sum + h.rating; }, 0) / HOTELS.length;
  el.innerHTML =
    "<li><strong>" + HOTELS.length + "</strong><span>hôtels sélectionnés</span></li>" +
    "<li><strong>" + cities + "</strong><span>destinations</span></li>" +
    "<li><strong>" + avg.toFixed(1) + "/10</strong><span>note moyenne</span></li>";
}

/* ---------- Démarrage ---------- */
document.addEventListener("DOMContentLoaded", function () {
  if (document.body.dataset.page === "home") {
    initHomeSearch();
    renderHeroStats();
    renderDestinations();
    renderFeaturedHotels();
    renderOffers();
    renderTestimonials();
  }
  initLayout();
});
