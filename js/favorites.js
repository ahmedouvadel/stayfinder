/* =========================================================
   StayFinder — favorites.js
   Ajout / retrait des hôtels favoris, persistés dans le localStorage.
   Tout bouton portant l'attribut data-favorite="<id hôtel>" devient
   automatiquement un bouton « cœur » (délégation d'événement).
   ========================================================= */

function getFavorites() {
  return getJSON(STORAGE_KEYS.favorites, []);
}

function isFavorite(hotelId) {
  return getFavorites().indexOf(hotelId) !== -1;
}

/* Ajoute ou retire l'hôtel ; renvoie true s'il est désormais favori */
function toggleFavorite(hotelId) {
  const favorites = getFavorites();
  const index = favorites.indexOf(hotelId);
  if (index === -1) favorites.push(hotelId);
  else favorites.splice(index, 1);
  setJSON(STORAGE_KEYS.favorites, favorites);
  return index === -1;
}

/* HTML d'un bouton favori (utilisé dans les cartes) */
function favoriteButtonHTML(hotelId, extraClass) {
  const active = isFavorite(hotelId);
  return '<button type="button" class="sf-fav-btn ' + (extraClass || "") + (active ? " is-active" : "") + '"' +
    ' data-favorite="' + hotelId + '" aria-pressed="' + active + '"' +
    ' aria-label="' + (active ? "Retirer des favoris" : "Ajouter aux favoris") + '">' +
    '<i class="bi ' + (active ? "bi-heart-fill" : "bi-heart") + '" aria-hidden="true"></i></button>';
}

/* Met à jour l'apparence de tous les boutons d'un même hôtel */
function refreshFavoriteButtons(hotelId) {
  const active = isFavorite(hotelId);
  document.querySelectorAll('[data-favorite="' + hotelId + '"]').forEach(function (btn) {
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", active);
    btn.setAttribute("aria-label", active ? "Retirer des favoris" : "Ajouter aux favoris");
    const icon = btn.querySelector("i");
    if (icon) icon.className = "bi " + (active ? "bi-heart-fill" : "bi-heart");
    const text = btn.querySelector(".sf-fav-text");
    if (text) text.textContent = active ? "Dans vos favoris" : "Ajouter aux favoris";
  });
}

/* Compteur affiché dans la barre de navigation */
function updateFavoritesCounter() {
  const count = getFavorites().length;
  document.querySelectorAll(".sf-fav-count").forEach(function (badge) {
    badge.textContent = count;
    badge.classList.toggle("d-none", count === 0);
  });
}

/* Un seul écouteur pour toute la page (fonctionne aussi pour les cartes créées dynamiquement) */
document.addEventListener("click", function (event) {
  const btn = event.target.closest("[data-favorite]");
  if (!btn) return;
  event.preventDefault();
  event.stopPropagation();
  const hotelId = btn.getAttribute("data-favorite");
  const hotel = getHotelById(hotelId);
  const added = toggleFavorite(hotelId);
  refreshFavoriteButtons(hotelId);
  updateFavoritesCounter();
  btn.classList.add("pop");
  setTimeout(function () { btn.classList.remove("pop"); }, 400);
  showToast((hotel ? hotel.name : "Hôtel") + (added ? " ajouté à vos favoris" : " retiré de vos favoris"));
  document.dispatchEvent(new CustomEvent("favorites:changed", { detail: { hotelId: hotelId, added: added } }));
});
