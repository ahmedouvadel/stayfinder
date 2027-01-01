# StayFinder — Plateforme de réservation d'hôtels

Mini-projet semestriel : **HTML5 · CSS3 · Bootstrap 5 · JavaScript · UX/UI Design**

> ⚠️ Projet académique de démonstration : aucune réservation ni aucun paiement réels.
> Les **10 hôtels de Nouakchott** sont de vrais établissements : nom, étoiles, description, équipements et photos viennent de leurs fiches sur [Umsiyeti](https://www.umsiyeti.com/en/hotels/nouakchott). Leurs notes, chambres, prix et disponibilités sont **indicatifs**. Les hôtels des autres villes et les avis clients sont **fictifs**.
> Aucune réservation ni aucun paiement réel n'est effectué.

---

## 1. Objectif

StayFinder permet à un voyageur de **découvrir, comparer et réserver** un hôtel en Mauritanie
(Nouakchott, Chinguetti, Nouadhibou) et à l'étranger (Marrakech, Paris, Dubaï, Istanbul, Dakar, Porto).
Le site reproduit le parcours d'une vraie plateforme de réservation : recherche, filtres,
fiche détaillée, choix de la chambre, calcul automatique du prix, formulaire validé et confirmation.

## 2. Technologies

| Technologie | Utilisation |
|---|---|
| **HTML5** | 6 pages sémantiques (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`), formulaires accessibles (labels, `aria-*`), métadonnées SEO |
| **CSS3** | Variables CSS (design tokens), Flexbox, CSS Grid (mosaïque des destinations, galerie), transitions, animations `@keyframes`, media queries, feuille d'impression |
| **Bootstrap 5.3** | Grille responsive, navbar repliable, cartes, formulaires, **Carousel** (avis), **Modal** (galerie, annulation), **Offcanvas** (filtres mobiles), **Toast** (notifications), **Tabs** (mon espace), **Accordion** (FAQ) |
| **JavaScript (vanilla)** | Manipulation du DOM, événements, méthodes de tableaux (`filter`, `sort`, `map`, `find`, `some`, `every`, `reduce`), validation, `localStorage` |

Aucun framework (pas de React/Vue/Angular), aucun backend, aucune étape de compilation.
Bootstrap et Bootstrap Icons sont copiés **localement** dans `assets/vendor/` : le site fonctionne hors ligne
(seules les polices Google Fonts nécessitent Internet, avec repli automatique sur Georgia / system-ui).

## 3. Structure du projet

```
stayfinder/
├── index.html              Accueil : hero, recherche, destinations, vedettes, offres, avis, FAQ, newsletter
├── hotels.html             Liste des hôtels : filtres + tri
├── hotel-details.html      Fiche hôtel (?id=nkc01) : galerie, équipements, chambres, réservation
├── reservation.html        Récapitulatif, options, coordonnées, paiement (démo)
├── confirmation.html       Billet de réservation (?ref=SF-2027-XXXXXX), impression
├── mes-reservations.html   Mon espace : réservations (annulation) et favoris
├── assets/
│   ├── images/             hero/, destinations/, hotels/ (dont hotels/nouakchott/), rooms/
│   ├── icons/favicon.svg   Logo / favicon
│   └── vendor/             Bootstrap 5.3.3 + Bootstrap Icons 1.11.3
├── css/
│   ├── style.css           Design tokens, base, boutons, formulaires, navbar, footer, animations
│   ├── components.css      Composants (cartes, galerie, chambres, billet…)
│   └── responsive.css      Tablette / smartphone + impression
├── js/
│   ├── data.js             Données : 21 hôtels (10 à Nouakchott), 50 chambres, destinations, avis, règles tarifaires
│   ├── storage.js          Accès au localStorage
│   ├── utils.js            Formatage, dates, calcul du prix, toasts
│   ├── favorites.js        Favoris (ajout / retrait, compteur)
│   ├── main.js             Éléments communs + page d'accueil
│   ├── hotels.js           Recherche, filtres, tri
│   ├── hotel-details.js    Fiche dynamique, lightbox, validation des dates
│   ├── reservation.js      Calcul du total, validation du formulaire, création de la réservation
│   ├── confirmation.js     Affichage et impression
│   └── my-bookings.js      Mes réservations / favoris
├── docs/
│   ├── design-spec.md      Cahier UX/UI (personas, parcours, charte, wireframes)
│   └── presentation.md     Support de présentation orale + scénario de démo
└── README.md
```

## 4. Fonctionnalités JavaScript

1. **Recherche par destination** (insensible aux accents et à la casse : « dubai » trouve « Dubaï »).
2. **Filtres** : destination, prix min/max (avec contrôle min ≤ max), note minimale, catégorie, équipements, capacité selon voyageurs/chambres — avec « chips » de filtres actifs.
3. **Tri** : recommandés, prix croissant, prix décroissant, mieux notés.
4. **Validation des dates** : arrivée ≥ aujourd'hui, départ > arrivée, 30 nuits max. (attributs `min` synchronisés).
5. **Calcul automatique du nombre de nuits.**
6. **Calcul automatique du prix** : sous-total, offre spéciale, petit-déjeuner, taxe de séjour 5 %, frais de service.
7. **Validation du formulaire** : nom complet, e-mail, téléphone (+222), longueur des demandes, paiement, conditions.
8. **Génération d'une référence unique** (`SF-2027-7K4Q9D`) et page de confirmation imprimable.
9. **Favoris** persistants (cœur sur chaque carte, compteur dans la navbar).
10. **Fiche hôtel dynamique** générée à partir de `?id=`.
11. **Galerie interactive** : lightbox, flèches, clavier ←/→, miniatures, balayage tactile.
12. Bonus : newsletter validée, annulation de réservation (modal), animations au défilement, règles de capacité et de disponibilité des chambres.

## 5. Lancer le projet

**Option 1 — double-clic** : ouvrir `index.html` dans Chrome, Edge ou Firefox.

**Option 2 — serveur local (recommandé pour la démonstration)** :

```bash
cd stayfinder
python -m http.server 8000
# puis ouvrir http://localhost:8000
```

ou l'extension **Live Server** de VS Code.

## 6. Parcours de réservation

```
Accueil (recherche) ─► Hôtels (filtres/tri) ─► Détails (chambre + dates) ─► Réservation ─► Confirmation
        │                                                                                     │
        └──────────────────────────► Mes réservations / Mes favoris ◄─────────────────────────┘
```

1. La recherche de l'accueil est transmise par l'URL (`hotels.html?dest=…&in=…&out=…&guests=…&rooms=…`) et mémorisée.
2. La fiche hôtel pré-remplit les dates ; le prix est estimé en direct et les règles (capacité, disponibilité, dates) sont vérifiées.
3. « Réserver » enregistre la sélection (`sf_pending_booking`) puis ouvre `reservation.html`.
4. Après validation, la réservation est ajoutée à `sf_bookings` et l'utilisateur est redirigé vers `confirmation.html?ref=…`.

### Clés `localStorage`

| Clé | Contenu |
|---|---|
| `sf_favorites` | Tableau d'identifiants d'hôtels favoris |
| `sf_search` | Dernière recherche (destination, dates, voyageurs, chambres) |
| `sf_pending_booking` | Sélection en cours (hôtel, chambre, dates) |
| `sf_bookings` | Réservations de démonstration confirmées / annulées |

Pour réinitialiser la démo : console du navigateur → `localStorage.clear()`.

### Formule du prix

```
sous-total        = prix de la chambre × nuits × chambres
réduction         = sous-total × offre %
petit-déjeuner    = 350 MRU × voyageurs × nuits   (option)
taxe de séjour    = (sous-total − réduction) × 5 %
frais de service  = 500 MRU
TOTAL             = sous-total − réduction + petit-déjeuner + taxe + frais
```

Exemple vérifié : Riad Safran, Suite Atlas, 4 nuits, 3 personnes, petit-déjeuner →
31 200 + 4 200 + 1 560 + 500 = **37 460 MRU**.

## 7. Tests réalisés

- Parcours complet recherche → confirmation, impression, annulation.
- Filtres combinés, tri (ordre des prix vérifié), état « aucun résultat », réinitialisation.
- Dates invalides (passé, départ = arrivée), capacité insuffisante, chambres indisponibles.
- Champs invalides du formulaire, persistance des favoris après rechargement.
- Liens invalides : `hotel-details.html?id=xyz`, `confirmation.html?ref=…` inconnu, réservation sans sélection.
- Affichage 390 px (smartphone), 768 px (tablette), 1440 px (ordinateur) : aucun débordement horizontal.
- Console : aucune erreur JavaScript ; serveur : aucune ressource manquante (404).

## 8. Crédits

Photos des hôtels de Nouakchott (`assets/images/hotels/nouakchott/`) : fiches des établissements sur [Umsiyeti](https://www.umsiyeti.com/en/hotels/nouakchott).
Autres photos : [Unsplash](https://unsplash.com) (licence Unsplash, usage libre), redimensionnées localement.
Icônes : Bootstrap Icons (MIT). Polices : Fraunces & Inter (Google Fonts, OFL).
