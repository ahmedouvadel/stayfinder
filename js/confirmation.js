/* =========================================================
   StayFinder — confirmation.js
   Affiche la réservation correspondant à ?ref= et permet
   de l'imprimer (window.print + feuille de style d'impression).
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  const ref = getQueryParam("ref");
  const booking = ref ? findBooking(ref) : null;

  if (!booking) {
    document.getElementById("confirmationContent").classList.add("d-none");
    document.getElementById("confirmationEmpty").classList.remove("d-none");
    return;
  }

  const hotel = getHotelById(booking.hotelId);
  const cancelled = booking.status === "annulée";

  document.getElementById("confirmTitle").textContent = cancelled ? "Réservation annulée" : "Votre réservation est confirmée !";
  document.getElementById("confirmLead").textContent = cancelled
    ? "Cette réservation de démonstration a été annulée."
    : "Merci " + booking.customer.name.split(" ")[0] + ". Un récapitulatif fictif aurait été envoyé à " + booking.customer.email + ".";
  document.getElementById("confirmIcon").classList.toggle("is-cancelled", cancelled);
  document.getElementById("bookingRef").textContent = booking.ref;

  document.getElementById("ticketHotel").innerHTML =
    (hotel ? '<img src="' + hotel.images[0] + '" alt="' + escapeHTML(booking.hotelName) + '">' : "") +
    "<div>" +
      '<p class="sf-eyebrow mb-1">' + booking.city + ", " + booking.country + "</p>" +
      '<h2 class="h4 mb-1">' + escapeHTML(booking.hotelName) + "</h2>" +
      '<p class="mb-0 text-muted">' + escapeHTML(booking.roomName) + " · " + booking.rooms + " chambre" + (booking.rooms > 1 ? "s" : "") + "</p>" +
      (hotel ? '<p class="mb-0 small text-muted"><i class="bi bi-geo-alt"></i> ' + (hotel.address === hotel.city ? hotel.city + ", " + hotel.country : hotel.address) + "</p>" : "") +
    "</div>";

  document.getElementById("ticketDates").innerHTML =
    dateBlock("Arrivée", booking.checkIn, "dès 14h00") +
    '<div class="sf-ticket__nights"><i class="bi bi-moon-stars"></i><span>' + booking.nights + " nuit" + (booking.nights > 1 ? "s" : "") + "</span></div>" +
    dateBlock("Départ", booking.checkOut, "avant 12h00");

  document.getElementById("ticketCustomer").innerHTML =
    item("Client", escapeHTML(booking.customer.name)) +
    item("E-mail", escapeHTML(booking.customer.email)) +
    item("Téléphone", escapeHTML(booking.customer.phone)) +
    item("Voyageurs", booking.guests + " personne" + (booking.guests > 1 ? "s" : "")) +
    item("Paiement", booking.paymentLabel) +
    item("Statut", '<span class="badge ' + (cancelled ? "text-bg-secondary" : "text-bg-success") + '">' + booking.status + "</span>") +
    (booking.customer.requests ? item("Demandes spéciales", escapeHTML(booking.customer.requests)) : "");

  const p = booking.price;
  document.getElementById("ticketPrice").innerHTML =
    priceLine(formatPrice(booking.pricePerNight) + " × " + booking.nights + " nuit(s)" + (booking.rooms > 1 ? " × " + booking.rooms : ""), formatPrice(p.subtotal)) +
    (p.discountAmount ? priceLine("Offre spéciale", "- " + formatPrice(p.discountAmount)) : "") +
    (p.breakfast ? priceLine("Petit-déjeuner", formatPrice(p.breakfast)) : "") +
    priceLine("Taxe de séjour (5 %)", formatPrice(p.taxes)) +
    priceLine("Frais de service", formatPrice(p.serviceFee)) +
    '<div class="sf-line sf-line--total"><span>Total</span><span>' + formatPrice(booking.total) + "</span></div>";

  document.getElementById("bookedOn").textContent = new Date(booking.createdAt).toLocaleString("fr-FR", { dateStyle: "long", timeStyle: "short" });
  document.getElementById("printBtn").addEventListener("click", function () { window.print(); });
});

function dateBlock(label, iso, hint) {
  const d = parseISODate(iso);
  return '<div class="sf-ticket__date"><span class="sf-ticket__label">' + label + "</span>" +
    "<strong>" + d.toLocaleDateString("fr-FR", { day: "numeric", month: "short" }) + "</strong>" +
    "<span>" + d.toLocaleDateString("fr-FR", { weekday: "long" }) + " " + d.getFullYear() + "</span>" +
    "<small>" + hint + "</small></div>";
}

function item(label, value) {
  return '<dl class="sf-dl"><dt>' + label + "</dt><dd>" + value + "</dd></dl>";
}

function priceLine(label, value) {
  return '<div class="sf-line"><span>' + label + "</span><span>" + value + "</span></div>";
}
