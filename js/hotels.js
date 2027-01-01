/* =========================================================
   StayFinder — hotels.js
   Page liste : recherche par destination, filtres (prix, note,
   catégorie, équipements, capacité) et tri des hôtels.
   Les résultats sont recalculés à chaque modification d'un filtre.
   ========================================================= */

/* État courant des filtres */
const filters = {
  destination: "",
  minPrice: null,
  maxPrice: null,
  minRating: 0,
  categories: [],
  facilities: [],
  guests: 1,
  rooms: 1,
  sort: "recommended"
};

let els = {};

document.addEventListener("DOMContentLoaded", function () {
  els = {
    form: document.getElementById("filtersForm"),
    destination: document.getElementById("filterDestination"),
    minPrice: document.getElementById("filterMinPrice"),
    maxPrice: document.getElementById("filterMaxPrice"),
    priceError: document.getElementById("priceError"),
    categories: document.getElementById("filterCategories"),
    facilities: document.getElementById("filterFacilities"),
    sort: document.getElementById("sortSelect"),
    results: document.getElementById("hotelResults"),
    count: document.getElementById("resultsCount"),
    chips: document.getElementById("activeFilters"),
    summary: document.getElementById("searchSummary"),
    reset: document.querySelectorAll(".js-reset-filters")
  };

  buildFilterControls();
  readInitialState();
  bindEvents();
  renderSearchSummary();
  applyFilters();
});

/* Génère les cases à cocher à partir des données (aucune liste codée en dur dans le HTML) */
function buildFilterControls() {
  const datalist = document.getElementById("filterDestinationList");
  const cities = Array.from(new Set(HOTELS.map(function (h) { return h.city; }))).sort();
  datalist.innerHTML = cities.map(function (c) { return '<option value="' + c + '">'; }).join("");

  els.categories.innerHTML = CATEGORIES.map(function (cat, i) {
    const count = HOTELS.filter(function (h) { return h.category === cat; }).length;
    return checkboxHTML("cat" + i, "category", cat, cat, count);
  }).join("");

  els.facilities.innerHTML = Object.keys(FACILITIES).map(function (key) {
    const f = FACILITIES[key];
    return checkboxHTML("fac-" + key, "facility", key, '<i class="bi ' + f.icon + ' me-1" aria-hidden="true"></i>' + f.label);
  }).join("");

  // Bornes de prix indicatives
  const prices = HOTELS.map(function (h) { return discountedPrice(h.pricePerNight, h.discount); });
  els.minPrice.placeholder = Math.min.apply(null, prices);
  els.maxPrice.placeholder = Math.max.apply(null, prices);
}

function checkboxHTML(id, name, value, label, count) {
  return (
    '<div class="form-check">' +
      '<input class="form-check-input" type="checkbox" id="' + id + '" name="' + name + '" value="' + value + '">' +
      '<label class="form-check-label d-flex justify-content-between w-100" for="' + id + '"><span>' + label + "</span>" +
      (count !== undefined ? '<span class="text-muted small">' + count + "</span>" : "") + "</label>" +
    "</div>"
  );
}

/* Paramètres de l'URL (venant de la recherche de l'accueil) ou dernière recherche mémorisée */
function readInitialState() {
  const saved = getSavedSearch();
  const dest = getQueryParam("dest");
  filters.destination = dest !== null ? dest : "";
  filters.guests = parseInt(getQueryParam("guests") || saved.guests || 1, 10);
  filters.rooms = parseInt(getQueryParam("rooms") || saved.rooms || 1, 10);

  // Si on arrive avec des paramètres, on met à jour la recherche mémorisée
  if (window.location.search) {
    saveSearch({
      destination: filters.destination,
      checkIn: getQueryParam("in") || saved.checkIn,
      checkOut: getQueryParam("out") || saved.checkOut,
      guests: filters.guests,
      rooms: filters.rooms
    });
  }
  els.destination.value = filters.destination;
}

function bindEvents() {
  // Toute modification d'un champ relance le filtrage
  els.form.addEventListener("input", readFormAndApply);
  els.form.addEventListener("change", readFormAndApply);
  els.form.addEventListener("submit", function (e) { e.preventDefault(); readFormAndApply(); });
  els.sort.addEventListener("change", function () {
    filters.sort = els.sort.value;
    applyFilters();
  });
  els.reset.forEach(function (btn) { btn.addEventListener("click", resetFilters); });

  // Suppression d'un filtre depuis les « chips »
  els.chips.addEventListener("click", function (event) {
    const chip = event.target.closest("[data-remove]");
    if (!chip) return;
    removeFilter(chip.dataset.remove, chip.dataset.value);
  });
}

function readFormAndApply() {
  filters.destination = els.destination.value.trim();
  filters.minPrice = els.minPrice.value === "" ? null : Number(els.minPrice.value);
  filters.maxPrice = els.maxPrice.value === "" ? null : Number(els.maxPrice.value);
  const rating = els.form.querySelector("input[name=rating]:checked");
  filters.minRating = rating ? Number(rating.value) : 0;
  filters.categories = checkedValues("category");
  filters.facilities = checkedValues("facility");

  // Validation simple des bornes de prix
  const invalidPrice = filters.minPrice !== null && filters.maxPrice !== null && filters.minPrice > filters.maxPrice;
  els.priceError.classList.toggle("d-none", !invalidPrice);
  els.minPrice.classList.toggle("is-invalid", invalidPrice);
  els.maxPrice.classList.toggle("is-invalid", invalidPrice);

  applyFilters();
}

function checkedValues(name) {
  return Array.from(els.form.querySelectorAll("input[name=" + name + "]:checked")).map(function (i) { return i.value; });
}

/* ---------- Cœur du filtrage : méthodes filter() et sort() ---------- */
function getFilteredHotels() {
  const dest = normalize(filters.destination);

  const result = HOTELS.filter(function (hotel) {
    const price = discountedPrice(hotel.pricePerNight, hotel.discount);
    const matchesDestination = !dest ||
      normalize(hotel.city).indexOf(dest) !== -1 ||
      normalize(hotel.country).indexOf(dest) !== -1 ||
      normalize(hotel.name).indexOf(dest) !== -1;
    const matchesMin = filters.minPrice === null || price >= filters.minPrice;
    const matchesMax = filters.maxPrice === null || price <= filters.maxPrice;
    const matchesRating = hotel.rating >= filters.minRating;
    const matchesCategory = filters.categories.length === 0 || filters.categories.indexOf(hotel.category) !== -1;
    const matchesFacilities = filters.facilities.every(function (f) { return hotel.facilities.indexOf(f) !== -1; });
    // Au moins une chambre peut accueillir les voyageurs avec le nombre de chambres demandé
    const matchesCapacity = hotel.rooms.some(function (room) {
      return room.capacity * filters.rooms >= filters.guests && room.available >= filters.rooms;
    });
    return matchesDestination && matchesMin && matchesMax && matchesRating &&
      matchesCategory && matchesFacilities && matchesCapacity;
  });

  const byPrice = function (h) { return discountedPrice(h.pricePerNight, h.discount); };
  const sorters = {
    "price-asc": function (a, b) { return byPrice(a) - byPrice(b); },
    "price-desc": function (a, b) { return byPrice(b) - byPrice(a); },
    "rating": function (a, b) { return b.rating - a.rating || b.reviews - a.reviews; },
    "recommended": function (a, b) { return (b.featured - a.featured) || (b.rating - a.rating); }
  };
  return result.sort(sorters[filters.sort] || sorters.recommended);
}

function applyFilters() {
  const hotels = getFilteredHotels();
  els.count.textContent = hotels.length + " hôtel" + (hotels.length > 1 ? "s" : "") + " trouvé" + (hotels.length > 1 ? "s" : "");

  if (hotels.length === 0) {
    els.results.innerHTML =
      '<div class="sf-empty-state">' +
        '<i class="bi bi-search" aria-hidden="true"></i>' +
        "<h2>Aucun hôtel ne correspond</h2>" +
        "<p>Essayez d'élargir votre budget, de retirer un équipement ou de choisir une autre destination.</p>" +
        '<button type="button" class="btn btn-sf-primary js-reset-empty">Réinitialiser les filtres</button>' +
      "</div>";
    els.results.querySelector(".js-reset-empty").addEventListener("click", resetFilters);
  } else {
    els.results.innerHTML = hotels.map(function (h) {
      return '<div class="col-12 reveal">' + hotelCardHTML(h, "horizontal") + "</div>";
    }).join("");
  }
  renderChips();
  observeReveal(els.results);
}

/* ---------- Filtres actifs (chips) ---------- */
function renderChips() {
  const chips = [];
  if (filters.destination) chips.push(chip("destination", "", '<i class="bi bi-geo-alt"></i> ' + escapeHTML(filters.destination)));
  if (filters.minPrice !== null) chips.push(chip("minPrice", "", "Min " + formatPrice(filters.minPrice)));
  if (filters.maxPrice !== null) chips.push(chip("maxPrice", "", "Max " + formatPrice(filters.maxPrice)));
  if (filters.minRating) chips.push(chip("rating", "", "Note " + filters.minRating + "+"));
  filters.categories.forEach(function (c) { chips.push(chip("category", c, c)); });
  filters.facilities.forEach(function (f) { chips.push(chip("facility", f, FACILITIES[f].label)); });
  els.chips.innerHTML = chips.join("");
  els.chips.classList.toggle("d-none", chips.length === 0);
}

function chip(type, value, label) {
  return '<button type="button" class="sf-chip" data-remove="' + type + '" data-value="' + value + '" aria-label="Retirer le filtre">' +
    label + ' <i class="bi bi-x" aria-hidden="true"></i></button>';
}

function removeFilter(type, value) {
  if (type === "destination") els.destination.value = "";
  if (type === "minPrice") els.minPrice.value = "";
  if (type === "maxPrice") els.maxPrice.value = "";
  if (type === "rating") els.form.querySelector("#rating-all").checked = true;
  if (type === "category" || type === "facility") {
    const input = els.form.querySelector("input[name=" + type + '][value="' + value + '"]');
    if (input) input.checked = false;
  }
  readFormAndApply();
}

function resetFilters() {
  els.form.reset();
  els.destination.value = "";
  els.sort.value = "recommended";
  filters.sort = "recommended";
  readFormAndApply();
}

/* ---------- Résumé de la recherche ---------- */
function renderSearchSummary() {
  const s = getSavedSearch();
  const parts = [];
  parts.push('<span><i class="bi bi-geo-alt"></i> ' + (filters.destination ? escapeHTML(filters.destination) : "Toutes les destinations") + "</span>");
  if (s.checkIn && s.checkOut && s.checkIn >= todayISO()) {
    const n = nightsBetween(s.checkIn, s.checkOut);
    parts.push('<span><i class="bi bi-calendar3"></i> ' + formatDate(s.checkIn, false) + " → " + formatDate(s.checkOut, false) +
      " (" + n + " nuit" + (n > 1 ? "s" : "") + ")</span>");
  } else {
    parts.push('<span><i class="bi bi-calendar3"></i> Dates flexibles</span>');
  }
  parts.push('<span><i class="bi bi-people"></i> ' + filters.guests + " voyageur" + (filters.guests > 1 ? "s" : "") +
    " · " + filters.rooms + " chambre" + (filters.rooms > 1 ? "s" : "") + "</span>");
  els.summary.innerHTML = parts.join("");
}
