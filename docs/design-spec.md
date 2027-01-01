# StayFinder — Cahier de conception UX/UI

Document de référence pour la maquette Figma et l'intégration.

## 1. Analyse des besoins

**Problème** : comparer des hôtels prend du temps (prix peu lisibles, frais cachés, interfaces non adaptées au mobile).
**Solution** : une plateforme claire qui affiche le prix total avant la confirmation, permet de filtrer rapidement et fonctionne sur tous les écrans.

### Utilisateurs cibles (personas)

| Persona | Profil | Besoins | Réponse StayFinder |
|---|---|---|---|
| **Aïcha, 29 ans** | Consultante, voyages d'affaires depuis Nouakchott, réserve sur smartphone | Rapidité, réservation en < 2 min | Recherche en 1 écran, coordonnées pré-remplies, barre « Réserver » fixe sur mobile |
| **Famille Ould Ahmed** | Parents + 2 enfants, vacances annuelles | Capacité des chambres, prix total clair | Filtre de capacité, erreurs explicites (« capacité insuffisante »), détail du prix ligne par ligne |
| **Julien, touriste** | Découvre la Mauritanie et le Maroc | Photos, avis, équipements | Galerie plein écran, note sur 10 + nombre d'avis, icônes d'équipements |

## 2. Arborescence (sitemap)

```
Accueil (index.html)
├── Hôtels (hotels.html) ─── filtres, tri
│   └── Détails (hotel-details.html?id=…)
│       └── Réservation (reservation.html)
│           └── Confirmation (confirmation.html?ref=…)
└── Mon espace (mes-reservations.html) ─── onglets Réservations | Favoris
```

Navigation principale (toutes les pages) : Accueil · Hôtels · Destinations · Offres · Mes réservations · Favoris · [Réserver]

## 3. Parcours utilisateurs

1. **Réserver** : Accueil → recherche (destination, dates, voyageurs, chambres) → liste filtrée → fiche hôtel → « Choisir » une chambre → « Réserver maintenant » → coordonnées + paiement → confirmation → impression.
2. **Comparer et sauvegarder** : Hôtels → filtres/tri → ♥ → Mon espace › Favoris → fiche.
3. **Gérer** : Mes réservations → Voir le détail / Annuler (modal de confirmation).

Principes appliqués : indicateur d'étapes (1 Choix · 2 Coordonnées · 3 Confirmation), retour possible (« Modifier la sélection »), messages d'erreur en langage clair à côté du champ, états vides avec action (« Réinitialiser les filtres »).

## 4. Charte graphique

### Couleurs

| Rôle | Nom | Hex | Usage |
|---|---|---|---|
| Primaire | Bleu nuit `--sf-ink` | `#0F2A3D` | Titres, boutons secondaires, footer — confiance |
| Accent | Or du désert `--sf-sand` | `#C8893B` | Boutons d'action (CTA), étoiles, soulignements |
| Secondaire | Sarcelle `--sf-teal` | `#1F6F6B` | Notes, catégories, cases cochées — évoque l'océan |
| Fond | Crème `--sf-cream` | `#FAF7F2` | Fond de page chaleureux |
| Surface | Blanc | `#FFFFFF` | Cartes, formulaires |
| Texte | `#1B1F24` / atténué `#6B7280` | | |
| Bordure | `#E8E2D8` | | |
| États | Succès `#2E7D5B` · Erreur `#C0392B` | | |

Justification : palette « Sahara premium » inspirée des dunes de l'Adrar et de l'Atlantique — ancrée localement, différente des dégradés violets génériques, contrastes AA respectés pour le texte.

### Typographie

- **Fraunces** (serif, titres) : élégance hôtelière.
- **Inter** (sans-serif, texte et interface) : lisibilité sur écran.
- Échelle : 48 / 36 / 28 / 22 / 18 / 16 / 14 px — interligne 1,6.

### Éléments visuels

- Rayons : 8 px (champs, boutons) · 16 px (cartes) · 24 px (panneau de recherche) · pilule (badges).
- Ombres : `sm 0 1px 3px` · `md 0 8px 24px` · `lg 0 20px 48px` (teinte bleu nuit à 8–16 %).
- Espacements : base 4 px (4, 8, 12, 16, 24, 32, 48, 64, 96).
- Boutons : **Primaire** (or, texte blanc) · **Sombre** (bleu nuit) · **Contour** · **Icône favori** (cercle blanc, cœur rouge actif).
- Icônes : Bootstrap Icons, trait fin.
- Animations : apparition au défilement (fondu + translation 24 px), survol des cartes (élévation −4 px, zoom image 5 %), coche animée de confirmation. Respect de `prefers-reduced-motion`.

### Points de rupture

| Nom | Largeur | Comportement |
|---|---|---|
| Smartphone | < 576 px | 1 colonne, galerie en défilement horizontal, barre « Réserver » fixe |
| Tablette | 576–991 px | 2 colonnes, filtres en Offcanvas, menu burger |
| Ordinateur | ≥ 992 px | Filtres en colonne latérale, carte de réservation collante (sticky) |

## 5. Maquettes fil de fer (wireframes)

### Accueil — desktop
```
┌──────────────────────────────────────────────────────────┐
│ LOGO   Accueil Hôtels Destinations Offres Mes résa  ♥ [Réserver] │
├──────────────────────────────────────────────────────────┤
│  HERO photo plein écran                                   │
│  « Votre prochain séjour, du Sahara à l'Atlantique. »     │
│  14 hôtels · 9 destinations · 8,8/10                      │
│ ┌──────────────────────────────────────────────────────┐ │
│ │ Destination │ Arrivée │ Départ │ Voyageurs │ Ch. │[Rechercher]│
│ └──────────────────────────────────────────────────────┘ │
├──────────────────────────────────────────────────────────┤
│ Destinations : [ GRANDE ][ ][ ] / [ ][ ] / [ ][ ][ ][ ]   │
│ Hôtels en vedette : [carte][carte][carte] ×2              │
│ Offres spéciales (fond bleu nuit) : [offre][offre][offre] │
│ Pourquoi StayFinder : [icône][icône][icône][icône]        │
│ Avis (carrousel) ‹ « citation » ›   • • • •               │
│ FAQ (accordéon) │ Newsletter [email][S'abonner]           │
│ FOOTER : marque │ Explorer │ Destinations │ Mon espace    │
└──────────────────────────────────────────────────────────┘
```

### Liste des hôtels
```
Fil d'Ariane · Titre · [résumé : destination | dates | voyageurs  (Modifier)]
┌ Filtres (3 col.) ┐ ┌ 12 hôtels trouvés        Trier par [▼] ┐
│ Destination      │ │ [chips filtres actifs ×]               │
│ Prix min / max   │ │ ┌ photo ♥ ┬ ville · catégorie        ┐ │
│ Note 8+ 8,5+ 9+  │ │ │         │ Nom ★★★★ 9,2 Exceptionnel│ │
│ Catégories ☐     │ │ │         │ description · icônes     │ │
│ Équipements ☐    │ │ │         │ 6 500 MRU/nuit [Détails] │ │
└──────────────────┘ └────────────────────────────────────────┘
Mobile : bouton [Filtres] → panneau Offcanvas ; cartes verticales.
```

### Détails
```
Fil d'Ariane / catégorie ★ / Nom / adresse          [9,2] [♥ Favori]
[ photo principale ][ p2 ][ p3 ]
[                  ][ p4 ][ p5 · Voir les 5 photos ]   → lightbox
┌ 8 col. ────────────────────────┐ ┌ 4 col. (sticky) ───┐
│ À propos                        │ │ Chambre [▼]         │
│ Équipements (grille)            │ │ Arrivée | Départ    │
│ Chambres : [img | specs | prix  │ │ Voyageurs | Chambres│
│            Choisir]             │ │ détail du prix      │
│ Infos pratiques                 │ │ [Réserver maintenant]│
└─────────────────────────────────┘ └─────────────────────┘
Hôtels similaires [3 cartes]
Mobile : galerie en défilement horizontal + barre fixe « prix · Réserver ».
```

### Réservation
```
① Choix ✓ — ② Coordonnées — ③ Confirmation
┌ 7 col. formulaire ──────────┐ ┌ 5 col. récapitulatif ┐
│ Nom* · E-mail* · Tél.*       │ │ [img] Hôtel ★ 9,4    │
│ Demandes spéciales (0/300)   │ │ Chambre, dates, nuits │
│ Option petit-déjeuner ☐      │ │ Détail du prix        │
│ Paiement ◉ Carte ○ Mobile ○  │ │ TOTAL                 │
│ ☐ Conditions                 │ └───────────────────────┘
│ [Confirmer · 37 460 MRU]     │   (en premier sur mobile)
└──────────────────────────────┘
```

### Confirmation
```
        ( ✓ animé )
  Votre réservation est confirmée !
┌ BILLET ───────────────────────────────┐
│ Référence SF-2027-XXXXXX        LOGO   │
│ [img] Hôtel · chambre · adresse        │
│ [ Arrivée 10 févr. ] ☾ 4 nuits [ Départ ] │
│- - - - - - - - - - - - - - - - - - - - │
│ Client …            │ Montant …  TOTAL │
└────────────────────────────────────────┘
[Imprimer] [Mes réservations] [Retour à l'accueil]
```

## 6. Accessibilité

Contrastes AA, `lang="fr"`, lien d'évitement « Aller au contenu », labels associés à chaque champ, `aria-live` sur les résultats et totaux, `aria-pressed` sur les favoris, navigation au clavier dans la galerie, focus visible doré.
