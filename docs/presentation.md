# StayFinder — Présentation du mini-projet

Support pour la soutenance (≈ 10 minutes + démonstration). Une section = une diapositive.

---

## 1. Sujet

**StayFinder** — plateforme de réservation d'hôtels (Mauritanie et international).
Objectif : trouver, comparer et réserver un hôtel en quelques clics, avec un prix total transparent.
Technologies imposées : HTML5 · CSS3 · Bootstrap 5 · JavaScript · UX/UI.

## 2. Utilisateurs cibles et besoins

- Voyageur d'affaires (mobile, rapidité).
- Famille (capacité des chambres, budget).
- Touriste (photos, avis, équipements).

→ Trois besoins clés : **rapidité**, **transparence du prix**, **confiance**.

## 3. Choix UX

- Recherche visible dès l'arrivée (panneau flottant sur le hero).
- Parcours en 3 étapes avec indicateur de progression.
- Prix total calculé en direct avant de confirmer (aucune surprise).
- Messages d'erreur précis à côté du champ concerné.
- États vides utiles (« Aucun hôtel… Réinitialiser les filtres »).
- Mobile : filtres en panneau latéral, barre « Réserver » fixe, galerie à faire glisser.

## 4. Choix UI (charte graphique)

- Palette « Sahara premium » : bleu nuit `#0F2A3D` (confiance), or du désert `#C8893B` (actions), sarcelle `#1F6F6B` (océan).
- Typographies : Fraunces (titres, élégance) + Inter (lisibilité).
- Cartes arrondies 16 px, ombres douces, photos grand format, micro-animations.

## 5. Architecture

- 6 pages HTML, 3 feuilles CSS (base / composants / responsive), 10 fichiers JS (un par responsabilité).
- Données structurées dans `data.js` (21 hôtels dont 10 vrais hôtels de Nouakchott issus d'Umsiyeti, 50 chambres).
- Passage d'informations entre pages : paramètres d'URL + `localStorage`.

## 6. HTML5 et CSS3

- Balises sémantiques, formulaires accessibles, métadonnées SEO.
- Variables CSS (design tokens), **Grid** (mosaïque des destinations, galerie), **Flexbox** (cartes, récapitulatifs).
- Transitions, `@keyframes` (coche animée, apparition au défilement), feuille `@media print`.

## 7. Bootstrap 5

Grille responsive · Navbar repliable · Cartes · Formulaires · **Carousel** (avis) · **Modal** (galerie, annulation) · **Offcanvas** (filtres mobiles) · **Toast** · **Tabs** · **Accordion** (FAQ).

## 8. JavaScript — fonctionnalités

1. Recherche par destination (sans accents : `normalize`).
2. Filtres combinés + tri (`filter`, `every`, `some`, `sort`).
3. Validation des dates et calcul des nuits.
4. Calcul automatique du prix.
5. Validation du formulaire (expressions régulières).
6. Référence unique et confirmation imprimable.
7. Favoris persistants (`localStorage`).
8. Fiche hôtel dynamique (`?id=`) et galerie interactive.

Extrait — cœur du filtrage :

```js
const result = HOTELS.filter(function (hotel) {
  return matchesDestination && matchesMin && matchesMax && matchesRating &&
         matchesCategory && matchesFacilities && matchesCapacity;
});
return result.sort(sorters[filters.sort]);
```

Extrait — calcul du prix :

```js
const subtotal = pricePerNight * nights * rooms;
const taxes = Math.round((subtotal - discountAmount) * PRICING.cityTaxRate);
const total = subtotal - discountAmount + breakfast + taxes + PRICING.serviceFee;
```

## 9. Tests

Parcours complet, cas d'erreur (dates passées, capacité, champs invalides, liens inconnus), 3 tailles d'écran, console sans erreur, aucune image manquante.

## 10. Difficultés et améliorations possibles

- Difficultés : conserver la sélection entre les pages sans backend → URL + `localStorage` ; dates locales vs UTC → fonctions `parseISODate` / `toISODate`.
- Améliorations : backend et base de données, vrais comptes utilisateurs, carte interactive, disponibilités par date, multilingue (arabe / anglais).

---

## Scénario de démonstration (≈ 4 min)

1. **Accueil** : présenter le hero, taper « nouakchott », 3 voyageurs → *Rechercher*.
2. **Liste** : montrer le résumé, trier par prix croissant, filtrer « Piscine » + note 9+, retirer un filtre via la chip, ajouter un favori (toast + compteur).
3. **Détails** (Dunes d'Or Palace) : ouvrir la galerie (flèches du clavier), choisir la *Suite Familiale*, mettre 5 voyageurs → message « capacité insuffisante », revenir à 3 → estimation mise à jour → *Réserver maintenant*.
4. **Réservation** : cliquer *Confirmer* sans rien remplir (erreurs), remplir, cocher le petit-déjeuner (total recalculé), choisir le paiement mobile, accepter → *Confirmer*.
5. **Confirmation** : référence unique, billet, *Imprimer* (aperçu d'impression).
6. **Mon espace** : la réservation apparaît, onglet Favoris, annuler une réservation (modal).
7. **Responsive** : réduire la fenêtre (ou F12 → mode appareil) : menu burger, filtres en Offcanvas, barre « Réserver ».

Astuce : `localStorage.clear()` dans la console pour repartir d'une démo vierge.
