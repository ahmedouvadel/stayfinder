/* =========================================================
   StayFinder — data.js
   Données de démonstration (projet académique).
   - Nouakchott : 10 vrais hôtels, informations et photos issues d'Umsiyeti ;
     notes, chambres, prix et disponibilités indicatifs.
   - Autres villes : hôtels FICTIFS.
   Prix en ouguiya (MRU) par nuit.
   ========================================================= */

const IMG = "assets/images/";

/* Libellés et icônes (Bootstrap Icons) des équipements */
const FACILITIES = {
  wifi: { label: "Wi-Fi gratuit", icon: "bi-wifi" },
  piscine: { label: "Piscine", icon: "bi-water" },
  parking: { label: "Parking", icon: "bi-p-square" },
  spa: { label: "Spa & bien-être", icon: "bi-flower1" },
  restaurant: { label: "Restaurant", icon: "bi-cup-hot" },
  clim: { label: "Climatisation", icon: "bi-snow" },
  "salle-sport": { label: "Salle de sport", icon: "bi-heart-pulse" },
  navette: { label: "Navette aéroport", icon: "bi-bus-front" },
  plage: { label: "Accès plage", icon: "bi-umbrella" },
  cuisine: { label: "Cuisine équipée", icon: "bi-egg-fried" }
};

const CATEGORIES = ["Hôtel", "Resort", "Boutique", "Auberge", "Appartement"];

/* Destinations populaires (page d'accueil) */
const DESTINATIONS = [
  { city: "Nouakchott", country: "Mauritanie", image: IMG + "destinations/nouakchott.jpg", tagline: "Capitale atlantique" },
  { city: "Chinguetti", country: "Mauritanie", image: IMG + "destinations/chinguetti.jpg", tagline: "Perle de l'Adrar" },
  { city: "Nouadhibou", country: "Mauritanie", image: IMG + "destinations/nouadhibou.jpg", tagline: "Banc d'Arguin" },
  { city: "Marrakech", country: "Maroc", image: IMG + "destinations/marrakech.jpg", tagline: "La ville ocre" },
  { city: "Paris", country: "France", image: IMG + "destinations/paris.jpg", tagline: "La ville lumière" },
  { city: "Dubaï", country: "Émirats arabes unis", image: IMG + "destinations/dubai.jpg", tagline: "Entre désert et gratte-ciel" },
  { city: "Istanbul", country: "Turquie", image: IMG + "destinations/istanbul.jpg", tagline: "Entre deux continents" },
  { city: "Dakar", country: "Sénégal", image: IMG + "destinations/dakar.jpg", tagline: "Teranga et océan" },
  { city: "Porto", country: "Portugal", image: IMG + "destinations/porto.jpg", tagline: "Charme du Douro" }
];

/* Avis clients (fictifs) pour le carrousel */
const TESTIMONIALS = [
  { name: "Aïcha M.", city: "Nouakchott", rating: 5, text: "J'ai comparé trois hôtels et réservé en moins de deux minutes depuis mon téléphone. Le récapitulatif du prix est très clair, aucune mauvaise surprise." },
  { name: "Famille Ould Ahmed", city: "Atar", rating: 5, text: "Le filtre par capacité des chambres nous a fait gagner du temps : nous avons trouvé une suite familiale à Marrakech pour nos vacances." },
  { name: "Julien R.", city: "Lyon", rating: 4, text: "Une interface élégante et rapide. Les photos et les notes m'ont aidé à choisir un riad à Marrakech avant de partir vers Chinguetti." },
  { name: "Mariem S.", city: "Nouadhibou", rating: 5, text: "J'adore la liste de favoris : je garde mes hôtels préférés et je retrouve mes réservations en un clic." }
];

/* ---------------------------------------------------------
   Hôtels — au moins 12 (ici 21), chacun avec ses chambres.
   pricePerNight de l'hôtel = prix de la chambre la moins chère.
   discount = réduction en % (offre spéciale), 0 sinon.
   source = origine des informations (hôtels réels) ; reviews = 0 → pas d'avis affichés.
   --------------------------------------------------------- */
const HOTELS = [
  /* ---- Nouakchott : vrais établissements, d'après leurs fiches sur Umsiyeti
     (umsiyeti.com/en/hotels/nouakchott) : nom, étoiles, description, équipements et photos.
     Les notes, les chambres, les prix et les disponibilités sont INDICATIFS (démonstration). ---- */
  {
    id: "nkc01", name: "MH Hotel", city: "Nouakchott", country: "Mauritanie", source: "Umsiyeti",
    category: "Hôtel", stars: 5, rating: 9.0, reviews: 0, discount: 0, featured: true,
    address: "Nouakchott",
    shortDescription: "Hôtel 5 étoiles moderne avec salle de sport, restaurant et navette aéroport.",
    description: "Le MH Hotel propose des hébergements climatisés équipés d'un bureau, d'une machine à café, d'un minibar, d'un coffre-fort, d'une télévision à écran plat et d'une salle de bain privative avec douche. Les articles de toilette, les serviettes et le linge de lit sont fournis, et certaines chambres disposent d'un coin salon. Un petit-déjeuner buffet, continental ou américain est servi sur place.",
    facilities: ["wifi", "navette", "salle-sport", "restaurant", "clim"],
    images: ["hotels/nouakchott/mh-2.jpg", "hotels/nouakchott/mh-1.jpg", "hotels/nouakchott/mh-3.jpg", "hotels/nouakchott/mh-5.jpg", "hotels/nouakchott/mh-6.jpg", "hotels/nouakchott/mh-4.jpg"],
    rooms: [
      { id: "nkc01-r1", name: "Chambre Deluxe", image: "hotels/nouakchott/mh-1.jpg", capacity: 2, beds: "1 lit king size", size: 30, pricePerNight: 5500, available: 5, amenities: ["Machine à café", "Minibar", "Coffre-fort"] },
      { id: "nkc01-r2", name: "Suite Junior avec salon", image: "hotels/nouakchott/mh-3.jpg", capacity: 3, beds: "1 lit king + canapé-lit", size: 42, pricePerNight: 7500, available: 2, amenities: ["Coin salon", "Bureau", "Douche à l'italienne"] }
    ]
  },
  {
    id: "nkc02", name: "FASQ Hotel", city: "Nouakchott", country: "Mauritanie", source: "Umsiyeti",
    category: "Hôtel", stars: 5, rating: 9.0, reviews: 0, discount: 5, featured: true,
    address: "Nouakchott",
    shortDescription: "Établissement de luxe au design moderne : spa, piscine intérieure et trois restaurants.",
    description: "L'hôtel FASQ est un établissement luxueux au design moderne et aux services haut de gamme. Il propose 130 chambres et suites confortables, plusieurs restaurants (Le Boulevard, The View au 6e étage, The Pearl en rooftop), le Lamar Spa avec hammam, sauna et salle de sport, une piscine intérieure, des salles de réunion et une navette aéroport (environ 25 minutes).",
    facilities: ["wifi", "spa", "piscine", "salle-sport", "restaurant", "parking", "clim", "navette"],
    images: ["hotels/nouakchott/fasq-1.jpg", "hotels/nouakchott/fasq-2.jpg", "hotels/nouakchott/fasq-3.jpg", "hotels/nouakchott/fasq-4.jpg"],
    rooms: [
      { id: "nkc02-r1", name: "Chambre Standard", image: "hotels/nouakchott/fasq-2.jpg", capacity: 2, beds: "1 lit king size", size: 32, pricePerNight: 6500, available: 6, amenities: ["Bureau", "Room service", "Climatisation"] },
      { id: "nkc02-r2", name: "Junior Suite", image: "hotels/nouakchott/fasq-3.jpg", capacity: 3, beds: "1 lit king + canapé", size: 48, pricePerNight: 9000, available: 3, amenities: ["Salon", "Accès spa", "Vue ville"] },
      { id: "nkc02-r3", name: "Suite Prestige", image: "hotels/nouakchott/fasq-4.jpg", capacity: 4, beds: "1 lit king + canapé-lit", size: 65, pricePerNight: 12500, available: 1, amenities: ["Grand salon", "Dressing", "Accès spa"] }
    ]
  },
  {
    id: "nkc03", name: "Sheraton Nouakchott", city: "Nouakchott", country: "Mauritanie", source: "Umsiyeti",
    category: "Hôtel", stars: 5, rating: 9.0, reviews: 0, discount: 0, featured: true,
    address: "Nouakchott",
    shortDescription: "Deux piscines, terrasse, sauna, salle de sport et jardin.",
    description: "Le Sheraton Nouakchott propose un service d'étage, un restaurant et une terrasse. Les clients profitent d'une piscine extérieure ouverte toute l'année, d'une salle de sport, d'un sauna et d'un jardin. Les chambres climatisées comprennent un coin salon, une télévision par satellite, un coffre-fort, une bouilloire et une salle de bain avec bidet et sèche-cheveux ; certaines ont un balcon ou une vue sur la ville. Petit-déjeuner buffet sur place.",
    facilities: ["wifi", "piscine", "navette", "restaurant", "salle-sport", "spa", "clim"],
    images: ["hotels/nouakchott/sheraton-1.jpg", "hotels/nouakchott/sheraton-2.jpg", "hotels/nouakchott/sheraton-3.jpg", "hotels/nouakchott/sheraton-5.jpg", "hotels/nouakchott/sheraton-6.jpg", "hotels/nouakchott/sheraton-4.jpg"],
    rooms: [
      { id: "nkc03-r1", name: "Chambre Deluxe King", image: "hotels/nouakchott/sheraton-3.jpg", capacity: 2, beds: "1 lit king size", size: 34, pricePerNight: 8000, available: 6, amenities: ["Balcon", "Bouilloire", "Coffre-fort"] },
      { id: "nkc03-r2", name: "Chambre Club vue ville", image: "hotels/nouakchott/sheraton-5.jpg", capacity: 2, beds: "1 lit king size", size: 38, pricePerNight: 9500, available: 3, amenities: ["Vue ville", "Coin salon", "Sèche-cheveux"] },
      { id: "nkc03-r3", name: "Suite Exécutive", image: "hotels/nouakchott/sheraton-4.jpg", capacity: 3, beds: "1 lit king + canapé-lit", size: 60, pricePerNight: 14000, available: 1, amenities: ["Bureau", "Salon séparé", "Balcon"] }
    ]
  },
  {
    id: "nkc04", name: "Grand Plaza Nouakchott", city: "Nouakchott", country: "Mauritanie", source: "Umsiyeti",
    category: "Hôtel", stars: 4, rating: 8.5, reviews: 0, discount: 0, featured: false,
    address: "Nouakchott",
    shortDescription: "Hôtel 4 étoiles avec réception 24 h/24, conciergerie et parking gratuit.",
    description: "Le Grand Plaza Nouakchott est un hôtel 4 étoiles qui propose une conciergerie, une bagagerie, une réception ouverte 24 h/24, une navette aéroport, un service d'étage et le Wi-Fi gratuit dans tout l'établissement. Toutes les chambres disposent d'une salle de bain privative avec douche, d'une télévision à écran plat et de la climatisation ; certaines ont un balcon. Petit-déjeuner servi sur demande.",
    facilities: ["wifi", "navette", "parking", "clim"],
    images: ["hotels/nouakchott/grand-plaza-1.jpg", "hotels/nouakchott/grand-plaza-2.jpg", "hotels/nouakchott/grand-plaza-5.jpg", "hotels/nouakchott/grand-plaza-3.jpg", "hotels/nouakchott/grand-plaza-6.jpg", "hotels/nouakchott/grand-plaza-4.jpg"],
    rooms: [
      { id: "nkc04-r1", name: "Chambre Double", image: "hotels/nouakchott/grand-plaza-5.jpg", capacity: 2, beds: "1 lit double", size: 24, pricePerNight: 3800, available: 6, amenities: ["Climatisation", "TV écran plat"] },
      { id: "nkc04-r2", name: "Chambre Supérieure", image: "hotels/nouakchott/grand-plaza-2.jpg", capacity: 2, beds: "1 lit king size", size: 30, pricePerNight: 4500, available: 3, amenities: ["Balcon", "Non-fumeurs"] },
      { id: "nkc04-r3", name: "Chambre Familiale", image: "hotels/nouakchott/grand-plaza-6.jpg", capacity: 4, beds: "1 lit double + 2 lits simples", size: 40, pricePerNight: 6200, available: 2, amenities: ["Espace famille", "Service d'étage"] }
    ]
  },
  {
    id: "nkc05", name: "Urban Hôtel Suites", city: "Nouakchott", country: "Mauritanie", source: "Umsiyeti",
    category: "Hôtel", stars: 4, rating: 8.5, reviews: 0, discount: 0, featured: false,
    address: "Nouakchott",
    shortDescription: "Suites équipées avec terrasse, bar et salon partagé.",
    description: "L'Urban Hôtel Suites est un hôtel 4 étoiles doté d'un bar, d'un salon partagé, d'une réception 24 h/24, d'une navette aéroport et du Wi-Fi gratuit. Les logements comprennent la climatisation, un bureau, une machine à café, un réfrigérateur, un minibar, un coffre-fort, une télévision, une terrasse, une armoire, une bouilloire et une salle de bain avec bidet. Accès pour les personnes à mobilité réduite.",
    facilities: ["wifi", "navette", "parking", "clim"],
    images: ["hotels/nouakchott/urban-1.jpg", "hotels/nouakchott/urban-2.jpg", "hotels/nouakchott/urban-4.jpg", "hotels/nouakchott/urban-5.jpg", "hotels/nouakchott/urban-3.jpg", "hotels/nouakchott/urban-6.jpg"],
    rooms: [
      { id: "nkc05-r1", name: "Chambre Double", image: "hotels/nouakchott/urban-2.jpg", capacity: 2, beds: "1 lit double", size: 26, pricePerNight: 3900, available: 5, amenities: ["Terrasse", "Minibar"] },
      { id: "nkc05-r2", name: "Chambre Twin Confort", image: "hotels/nouakchott/urban-5.jpg", capacity: 3, beds: "2 lits simples + fauteuils", size: 32, pricePerNight: 4700, available: 3, amenities: ["Coin salon", "Machine à café"] },
      { id: "nkc05-r3", name: "Suite avec salon", image: "hotels/nouakchott/urban-4.jpg", capacity: 3, beds: "1 lit king + canapé", size: 45, pricePerNight: 5800, available: 2, amenities: ["Salon", "Réfrigérateur", "Terrasse"] }
    ]
  },
  {
    id: "nkc06", name: "Sunset Hôtel", city: "Nouakchott", country: "Mauritanie", source: "Umsiyeti",
    category: "Hôtel", stars: 4, rating: 8.5, reviews: 0, discount: 0, featured: false,
    address: "Nouakchott",
    shortDescription: "Piscine intérieure, salle de sport, restaurant et bar.",
    description: "Le Sunset Hôtel propose la location de vélos, une terrasse, un restaurant et un bar. Cet hôtel 4 étoiles offre une conciergerie, une réception 24 h/24, une navette aéroport, un service d'étage et le Wi-Fi gratuit. Les chambres sont équipées de la climatisation, d'un bureau, d'une bouilloire, d'un réfrigérateur, d'un minibar, d'un coffre-fort, d'une télévision et d'une salle de bain avec bidet.",
    facilities: ["wifi", "navette", "salle-sport", "restaurant", "parking", "clim", "piscine"],
    images: ["hotels/nouakchott/sunset-1.jpg", "hotels/nouakchott/sunset-2.jpg", "hotels/nouakchott/sunset-3.jpg", "hotels/nouakchott/sunset-4.jpg", "hotels/nouakchott/sunset-5.jpg", "hotels/nouakchott/sunset-6.jpg"],
    rooms: [
      { id: "nkc06-r1", name: "Chambre Standard", image: "hotels/nouakchott/sunset-2.jpg", capacity: 2, beds: "1 lit double", size: 24, pricePerNight: 3600, available: 6, amenities: ["Bouilloire", "Minibar"] },
      { id: "nkc06-r2", name: "Chambre Deluxe", image: "hotels/nouakchott/sunset-3.jpg", capacity: 2, beds: "1 lit king size", size: 30, pricePerNight: 4400, available: 3, amenities: ["Coffre-fort", "Bureau", "Réfrigérateur"] }
    ]
  },
  {
    id: "nkc07", name: "Hôtel Hiba", city: "Nouakchott", country: "Mauritanie", source: "Umsiyeti",
    category: "Hôtel", stars: 4, rating: 8.5, reviews: 0, discount: 0, featured: false,
    address: "Nouakchott",
    shortDescription: "Hôtel 4 étoiles avec restaurant, bar et chambres familiales.",
    description: "L'Hôtel Hiba dispose d'un restaurant, d'un bar et d'un salon partagé. Ses hébergements climatisés offrent le Wi-Fi gratuit et une salle de bain privative. Les clients profitent d'un service d'étage, d'une réception 24 h/24 et d'un bureau de change. Les chambres comprennent un bureau, une télévision à écran plat, une armoire et une bouilloire ; certaines ont un balcon.",
    facilities: ["wifi", "restaurant", "clim"],
    images: ["hotels/nouakchott/hiba-1.jpg", "hotels/nouakchott/hiba-3.jpg", "hotels/nouakchott/hiba-4.jpg", "hotels/nouakchott/hiba-2.jpg", "hotels/nouakchott/hiba-5.jpg", "hotels/nouakchott/hiba-6.jpg"],
    rooms: [
      { id: "nkc07-r1", name: "Chambre Double", image: "hotels/nouakchott/hiba-3.jpg", capacity: 2, beds: "1 lit double", size: 24, pricePerNight: 3400, available: 5, amenities: ["Bureau", "Bouilloire"] },
      { id: "nkc07-r2", name: "Chambre Confort", image: "hotels/nouakchott/hiba-5.jpg", capacity: 2, beds: "1 lit king size", size: 28, pricePerNight: 3900, available: 4, amenities: ["Balcon", "TV écran plat"] },
      { id: "nkc07-r3", name: "Chambre Familiale", image: "hotels/nouakchott/hiba-4.jpg", capacity: 3, beds: "1 lit king + canapé", size: 34, pricePerNight: 4800, available: 2, amenities: ["Coin salon", "Non-fumeurs"] }
    ]
  },
  {
    id: "nkc08", name: "Hôtel Semiramis City Center", city: "Nouakchott", country: "Mauritanie", source: "Umsiyeti",
    category: "Hôtel", stars: 4, rating: 8.5, reviews: 0, discount: 0, featured: false,
    address: "À 1 km du Grand Marché, Nouakchott",
    shortDescription: "Au centre-ville, à 1 km du Grand Marché, navette aéroport gratuite.",
    description: "Ouvert en 2008, l'Hôtel Semiramis City Center se trouve à 1 km du Grand Marché. Les chambres offrent un balcon avec vue sur la ville, un coin salon, une télévision par satellite et une salle de bain avec baignoire ou douche, sèche-cheveux et articles de toilette. Petit-déjeuner continental, centre d'affaires, location de voitures, boutique de souvenirs et réception 24 h/24 (arabe, anglais, espagnol, français).",
    facilities: ["wifi", "navette", "parking", "restaurant", "clim"],
    images: ["hotels/nouakchott/semiramis-1.jpg", "hotels/nouakchott/semiramis-2.jpg", "hotels/nouakchott/semiramis-3.jpg", "hotels/nouakchott/semiramis-6.jpg", "hotels/nouakchott/semiramis-4.jpg", "hotels/nouakchott/semiramis-5.jpg"],
    rooms: [
      { id: "nkc08-r1", name: "Chambre Classique", image: "hotels/nouakchott/semiramis-2.jpg", capacity: 2, beds: "1 lit double", size: 24, pricePerNight: 3500, available: 6, amenities: ["Balcon vue ville", "TV satellite"] },
      { id: "nkc08-r2", name: "Chambre Supérieure avec salon", image: "hotels/nouakchott/semiramis-3.jpg", capacity: 3, beds: "1 lit king + fauteuils", size: 32, pricePerNight: 4300, available: 3, amenities: ["Coin salon", "Bureau", "Baignoire"] }
    ]
  },
  {
    id: "nkc09", name: "Marrakech - Premium Suite", city: "Nouakchott", country: "Mauritanie", source: "Umsiyeti",
    category: "Appartement", stars: 3, rating: 8.0, reviews: 0, discount: 0, featured: false,
    address: "Nouakchott",
    shortDescription: "Suites avec terrasse, piscine extérieure, jardin et restaurant.",
    description: "Marrakech - Premium Suite propose le Wi-Fi gratuit, une piscine extérieure, un jardin et un restaurant. Les logements disposent d'une terrasse, de la climatisation, d'une télévision à écran plat et d'une salle de bain privative avec bidet et articles de toilette gratuits. Les serviettes et le linge de lit sont disponibles moyennant un supplément.",
    facilities: ["wifi", "piscine", "parking", "restaurant", "clim"],
    images: ["hotels/nouakchott/marrakech-suite-1.jpg", "hotels/nouakchott/marrakech-suite-2.jpg", "hotels/nouakchott/marrakech-suite-5.jpg", "hotels/nouakchott/marrakech-suite-3.jpg", "hotels/nouakchott/marrakech-suite-4.jpg", "hotels/nouakchott/marrakech-suite-6.jpg"],
    rooms: [
      { id: "nkc09-r1", name: "Suite Premium", image: "hotels/nouakchott/marrakech-suite-2.jpg", capacity: 2, beds: "1 lit king size", size: 35, pricePerNight: 3200, available: 4, amenities: ["Terrasse", "Climatisation"] },
      { id: "nkc09-r2", name: "Suite Familiale avec salon", image: "hotels/nouakchott/marrakech-suite-5.jpg", capacity: 4, beds: "1 lit king + canapé-lit", size: 55, pricePerNight: 4500, available: 2, amenities: ["Salon", "Terrasse", "Non-fumeurs"] }
    ]
  },
  {
    id: "nkc10", name: "CasaHouse Apparts", city: "Nouakchott", country: "Mauritanie", source: "Umsiyeti",
    category: "Appartement", stars: 3, rating: 8.0, reviews: 0, discount: 0, featured: false,
    address: "Nouakchott",
    shortDescription: "Appartements avec piscine intérieure et vue sur la mer.",
    description: "CasaHouse Apparts propose le Wi-Fi gratuit, un parking privé gratuit et une piscine intérieure. Les logements comprennent une terrasse, la climatisation, une télévision et une salle de bain avec douche ; certains disposent d'un balcon ou d'un patio avec vue sur la mer. Petit-déjeuner buffet, à la carte ou continental sur place, jardin et salon partagé.",
    facilities: ["wifi", "piscine", "navette", "parking", "clim"],
    images: ["hotels/nouakchott/casahouse-1.jpg", "hotels/nouakchott/casahouse-3.jpg", "hotels/nouakchott/casahouse-5.jpg", "hotels/nouakchott/casahouse-4.jpg", "hotels/nouakchott/casahouse-2.jpg", "hotels/nouakchott/casahouse-6.jpg"],
    rooms: [
      { id: "nkc10-r1", name: "Studio Confort", image: "hotels/nouakchott/casahouse-3.jpg", capacity: 2, beds: "1 lit double", size: 28, pricePerNight: 2600, available: 4, amenities: ["Terrasse", "Climatisation"] },
      { id: "nkc10-r2", name: "Appartement 2 chambres", image: "hotels/nouakchott/casahouse-5.jpg", capacity: 4, beds: "1 lit double + 2 lits simples", size: 70, pricePerNight: 4800, available: 2, amenities: ["Salon", "Balcon vue mer", "Coin repas"] }
    ]
  },
  /* ---- Autres destinations : hôtels FICTIFS de démonstration ---- */
  {
    id: "h03", name: "Oasis de Chinguetti", city: "Chinguetti", country: "Mauritanie",
    category: "Auberge", stars: 3, rating: 9.0, reviews: 198, discount: 0, featured: true,
    address: "Vieille ville, près des bibliothèques anciennes",
    shortDescription: "Auberge en pierre au cœur de la palmeraie, nuits sous les étoiles.",
    description: "Construite en pierre sèche selon la tradition de l'Adrar, l'Oasis de Chinguetti accueille les voyageurs à deux pas des bibliothèques de manuscrits. Dîner mauritanien sous la tente, excursions à dos de dromadaire et bivouac dans les dunes sont proposés par l'équipe locale.",
    facilities: ["wifi", "parking", "restaurant"],
    images: ["hotels/oasis-kasbah.jpg", "hotels/desert-camp.jpg", "hotels/riad-courtyard.jpg", "hotels/stone-bath.jpg", "hotels/restaurant.jpg"],
    rooms: [
      { id: "h03-r1", name: "Chambre Traditionnelle", image: "rooms/tropical.jpg", capacity: 2, beds: "1 lit double", size: 20, pricePerNight: 2200, available: 4, amenities: ["Ventilateur", "Salle d'eau"] },
      { id: "h03-r2", name: "Chambre Triple Caravane", image: "rooms/twin.jpg", capacity: 3, beds: "3 lits simples", size: 26, pricePerNight: 2900, available: 1, amenities: ["Terrasse", "Salle d'eau"] },
      { id: "h03-r3", name: "Tente nomade de luxe", image: "rooms/wood-sun.jpg", capacity: 2, beds: "1 lit double", size: 24, pricePerNight: 3400, available: 2, amenities: ["Vue dunes", "Petit-déjeuner"] }
    ]
  },
  {
    id: "h04", name: "Côte d'Arguin Lodge", city: "Nouadhibou", country: "Mauritanie",
    category: "Resort", stars: 4, rating: 8.8, reviews: 241, discount: 10, featured: true,
    address: "Baie du Lévrier, route de Cansado",
    shortDescription: "Lodge en bois face à la baie, idéal pour observer les oiseaux.",
    description: "Porte d'entrée vers le Parc national du Banc d'Arguin, ce lodge en bois surplombe la baie du Lévrier. Piscine à débordement, restaurant de poissons frais et excursions en lanche traditionnelle vous attendent pour un séjour au rythme de l'océan.",
    facilities: ["wifi", "piscine", "parking", "restaurant", "plage", "navette"],
    images: ["hotels/arguin-lodge.jpg", "hotels/deck-pool.jpg", "hotels/lodge-night-pool.jpg", "hotels/beach-pavilion.jpg", "hotels/restaurant.jpg"],
    rooms: [
      { id: "h04-r1", name: "Bungalow Jardin", image: "rooms/wood-sun.jpg", capacity: 2, beds: "1 lit queen size", size: 28, pricePerNight: 4600, available: 4, amenities: ["Terrasse", "Wi-Fi"] },
      { id: "h04-r2", name: "Bungalow Vue Baie", image: "rooms/wood-suite.jpg", capacity: 3, beds: "1 lit king + 1 lit simple", size: 36, pricePerNight: 5900, available: 2, amenities: ["Vue mer", "Hamac", "Minibar"] }
    ]
  },
  {
    id: "h05", name: "Riad Safran", city: "Marrakech", country: "Maroc",
    category: "Boutique", stars: 4, rating: 9.4, reviews: 527, discount: 0, featured: true,
    address: "Derb Sidi Bouloukat, Médina",
    shortDescription: "Riad raffiné avec patio, zellige et hammam privé en pleine médina.",
    description: "Caché dans une ruelle calme de la médina, le Riad Safran réunit huit chambres autour d'un patio planté d'orangers. Fontaine en zellige, hammam traditionnel et terrasse panoramique sur l'Atlas composent une parenthèse hors du temps, à cinq minutes de la place Jemaa el-Fna.",
    facilities: ["wifi", "piscine", "spa", "restaurant", "clim"],
    images: ["hotels/riad-fountain.jpg", "hotels/riad-courtyard.jpg", "hotels/stone-bath.jpg", "hotels/boutique-lounge.jpg", "hotels/terrace-view.jpg"],
    rooms: [
      { id: "h05-r1", name: "Chambre Zellige", image: "rooms/gold.jpg", capacity: 2, beds: "1 lit double", size: 22, pricePerNight: 5200, available: 3, amenities: ["Climatisation", "Produits bio"] },
      { id: "h05-r2", name: "Suite Atlas", image: "rooms/heritage.jpg", capacity: 3, beds: "1 lit king + canapé-lit", size: 40, pricePerNight: 7800, available: 1, amenities: ["Salon", "Cheminée", "Vue terrasse"] }
    ]
  },
  {
    id: "h06", name: "Palmeraie Resort & Spa", city: "Marrakech", country: "Maroc",
    category: "Resort", stars: 5, rating: 9.1, reviews: 903, discount: 20, featured: false,
    address: "Circuit de la Palmeraie",
    shortDescription: "Villas et piscines au milieu de 10 hectares de palmiers.",
    description: "Au cœur de la célèbre palmeraie, ce resort propose des villas élégantes, trois piscines chauffées, un spa de 1 500 m² et un club enfants. Parfait pour un séjour familial ou une escapade bien-être à 15 minutes du centre historique.",
    facilities: ["wifi", "piscine", "parking", "spa", "restaurant", "clim", "salle-sport", "navette"],
    images: ["hotels/palmeraie-pool.jpg", "hotels/palmeraie-villas.jpg", "hotels/palms-pool.jpg", "hotels/spa.jpg", "hotels/fitness.jpg"],
    rooms: [
      { id: "h06-r1", name: "Chambre Supérieure", image: "rooms/design.jpg", capacity: 2, beds: "1 lit king size", size: 35, pricePerNight: 7400, available: 8, amenities: ["Balcon", "Vue jardin"] },
      { id: "h06-r2", name: "Villa Famille avec piscine", image: "rooms/loft.jpg", capacity: 5, beds: "2 chambres, 3 lits", size: 110, pricePerNight: 16800, available: 2, amenities: ["Piscine privée", "Cuisine", "Majordome"] },
      { id: "h06-r3", name: "Suite Junior", image: "rooms/premium.jpg", capacity: 3, beds: "1 lit king + canapé-lit", size: 48, pricePerNight: 9900, available: 4, amenities: ["Salon", "Baignoire"] }
    ]
  },
  {
    id: "h07", name: "Maison Seine", city: "Paris", country: "France",
    category: "Boutique", stars: 4, rating: 8.9, reviews: 1120, discount: 0, featured: true,
    address: "Quai des Grands-Augustins, 6e arrondissement",
    shortDescription: "Hôtel de charme haussmannien à deux pas de Notre-Dame.",
    description: "La Maison Seine occupe un immeuble haussmannien rénové sur les quais. Moulures, parquet ancien et mobilier design créent une atmosphère intime. Le salon-bibliothèque sert un petit-déjeuner de produits de boulangers parisiens.",
    facilities: ["wifi", "restaurant", "clim"],
    images: ["hotels/hotel-sign.jpg", "hotels/boutique-lounge.jpg", "hotels/white-living.jpg", "hotels/bathroom.jpg", "hotels/restaurant.jpg"],
    rooms: [
      { id: "h07-r1", name: "Chambre Classique", image: "rooms/heritage.jpg", capacity: 2, beds: "1 lit double", size: 18, pricePerNight: 9800, available: 3, amenities: ["Wi-Fi", "Plateau de courtoisie"] },
      { id: "h07-r2", name: "Chambre Balcon Seine", image: "rooms/classic.jpg", capacity: 2, beds: "1 lit queen size", size: 24, pricePerNight: 13200, available: 1, amenities: ["Balcon", "Vue Seine"] }
    ]
  },
  {
    id: "h08", name: "Le Marais Appartements", city: "Paris", country: "France",
    category: "Appartement", stars: 3, rating: 8.3, reviews: 406, discount: 10, featured: false,
    address: "Rue de Bretagne, 3e arrondissement",
    shortDescription: "Appartements chaleureux au cœur du Marais, idéal pour les familles.",
    description: "Ces appartements lumineux du Marais offrent l'indépendance d'un logement avec les services d'un hôtel : ménage quotidien, réception 24h/24 et linge fourni. Marchés, musées et cafés se trouvent à quelques pas.",
    facilities: ["wifi", "clim", "cuisine"],
    images: ["hotels/marais-flat.jpg", "hotels/apartment-living.jpg", "hotels/white-living.jpg", "hotels/apartment-lounge.jpg", "hotels/bathroom.jpg"],
    rooms: [
      { id: "h08-r1", name: "Studio Marais", image: "rooms/minimal.jpg", capacity: 2, beds: "1 lit double", size: 25, pricePerNight: 7100, available: 4, amenities: ["Kitchenette", "Wi-Fi"] },
      { id: "h08-r2", name: "Appartement Famille", image: "rooms/floral.jpg", capacity: 4, beds: "1 lit double + canapé-lit", size: 55, pricePerNight: 10900, available: 2, amenities: ["Cuisine", "Lave-linge", "Salon"] }
    ]
  },
  {
    id: "h09", name: "Marina Pearl", city: "Dubaï", country: "Émirats arabes unis",
    category: "Hôtel", stars: 5, rating: 9.3, reviews: 1587, discount: 0, featured: true,
    address: "Dubai Marina Walk",
    shortDescription: "Tour moderne avec piscine à débordement sur le toit.",
    description: "Le Marina Pearl domine la marina avec ses baies vitrées et sa piscine à débordement au 40e étage. Restaurants gastronomiques, spa et salle de sport ouverte 24h/24 en font une adresse prisée des voyageurs exigeants.",
    facilities: ["wifi", "piscine", "parking", "spa", "restaurant", "clim", "salle-sport", "navette", "plage"],
    images: ["hotels/marina-infinity.jpg", "hotels/marina-pool-deck.jpg", "hotels/grand-lobby.jpg", "hotels/fitness.jpg", "hotels/spa.jpg"],
    rooms: [
      { id: "h09-r1", name: "Chambre Marina", image: "rooms/city.jpg", capacity: 2, beds: "1 lit king size", size: 40, pricePerNight: 11500, available: 7, amenities: ["Vue marina", "Machine à café"] },
      { id: "h09-r2", name: "Suite Skyline", image: "rooms/city-suite.jpg", capacity: 3, beds: "1 lit king + canapé-lit", size: 72, pricePerNight: 19800, available: 2, amenities: ["Salon", "Baignoire vue mer", "Accès lounge"] }
    ]
  },
  {
    id: "h10", name: "Desert Rose Villas", city: "Dubaï", country: "Émirats arabes unis",
    category: "Resort", stars: 5, rating: 9.0, reviews: 455, discount: 15, featured: false,
    address: "Route d'Al Qudra",
    shortDescription: "Villas privées avec piscine, entre dunes et ciel étoilé.",
    description: "À la lisière du désert, Desert Rose Villas propose des villas contemporaines avec piscine privée, un service de majordome et des dîners sous les étoiles. Un refuge calme à 35 minutes du centre-ville.",
    facilities: ["wifi", "piscine", "parking", "spa", "restaurant", "clim", "navette"],
    images: ["hotels/villa-pool.jpg", "hotels/villa-modern.jpg", "hotels/villa-garden.jpg", "hotels/cliff-pool.jpg", "hotels/stone-bath.jpg"],
    rooms: [
      { id: "h10-r1", name: "Villa une chambre", image: "rooms/loft.jpg", capacity: 2, beds: "1 lit king size", size: 85, pricePerNight: 21000, available: 3, amenities: ["Piscine privée", "Terrasse"] },
      { id: "h10-r2", name: "Villa trois chambres", image: "rooms/panorama.jpg", capacity: 6, beds: "3 chambres, 4 lits", size: 190, pricePerNight: 34500, available: 1, amenities: ["Piscine privée", "Cuisine", "Majordome"] }
    ]
  },
  {
    id: "h11", name: "Bosphorus House", city: "Istanbul", country: "Turquie",
    category: "Boutique", stars: 4, rating: 8.7, reviews: 733, discount: 0, featured: false,
    address: "Karaköy, Beyoğlu",
    shortDescription: "Maison ottomane restaurée avec terrasse sur le Bosphore.",
    description: "Bosphorus House est une demeure ottomane du XIXe siècle restaurée avec soin. Sa terrasse offre une vue sur le Bosphore et la vieille ville ; le petit-déjeuner turc y est servi chaque matin. Sainte-Sophie et la Mosquée bleue sont à 15 minutes en tramway.",
    facilities: ["wifi", "restaurant", "clim"],
    images: ["hotels/istanbul-mosque.jpg", "hotels/boutique-lounge.jpg", "hotels/terrace-view.jpg", "hotels/stone-bath.jpg", "hotels/restaurant.jpg"],
    rooms: [
      { id: "h11-r1", name: "Chambre Ottomane", image: "rooms/floral.jpg", capacity: 2, beds: "1 lit double", size: 21, pricePerNight: 4900, available: 5, amenities: ["Wi-Fi", "Thé offert"] },
      { id: "h11-r2", name: "Suite Bosphore", image: "rooms/gold.jpg", capacity: 3, beds: "1 lit king + canapé-lit", size: 38, pricePerNight: 7600, available: 2, amenities: ["Vue Bosphore", "Salon"] }
    ]
  },
  {
    id: "h12", name: "Teranga Bay Resort", city: "Dakar", country: "Sénégal",
    category: "Resort", stars: 4, rating: 8.5, reviews: 388, discount: 10, featured: true,
    address: "Corniche des Almadies",
    shortDescription: "Resort tropical avec piscine et accès direct à la plage.",
    description: "Sur la pointe des Almadies, Teranga Bay Resort cultive l'art de l'accueil sénégalais. Jardins tropicaux, piscine lagon, plage privée et restaurant de grillades de poisson composent un séjour détente à 20 minutes du centre de Dakar.",
    facilities: ["wifi", "piscine", "parking", "restaurant", "clim", "plage", "salle-sport"],
    images: ["hotels/teranga-pool.jpg", "hotels/tropical-pool.jpg", "hotels/beach-pavilion.jpg", "hotels/canopy-pool.jpg", "hotels/restaurant.jpg"],
    rooms: [
      { id: "h12-r1", name: "Chambre Jardin", image: "rooms/tropical.jpg", capacity: 2, beds: "1 lit queen size", size: 28, pricePerNight: 4300, available: 6, amenities: ["Terrasse", "Climatisation"] },
      { id: "h12-r2", name: "Suite Océan", image: "rooms/wood-suite.jpg", capacity: 4, beds: "1 lit king + 2 lits simples", size: 58, pricePerNight: 7900, available: 2, amenities: ["Vue mer", "Salon", "Baignoire"] }
    ]
  },
  {
    id: "h13", name: "Ribeira Riverside", city: "Porto", country: "Portugal",
    category: "Hôtel", stars: 3, rating: 8.4, reviews: 612, discount: 0, featured: false,
    address: "Cais da Ribeira",
    shortDescription: "Hôtel coloré sur les quais du Douro, près des caves à vin.",
    description: "Dans une façade d'azulejos typique de la Ribeira, cet hôtel chaleureux offre des chambres lumineuses avec vue sur le Douro et le pont Dom-Luís. Idéal pour découvrir Porto à pied.",
    facilities: ["wifi", "restaurant", "clim"],
    images: ["hotels/atrium-garden.jpg", "hotels/white-living.jpg", "hotels/terrace-view.jpg", "hotels/bathroom.jpg", "hotels/restaurant.jpg"],
    rooms: [
      { id: "h13-r1", name: "Chambre Standard", image: "rooms/classic.jpg", capacity: 2, beds: "1 lit double", size: 19, pricePerNight: 4100, available: 6, amenities: ["Wi-Fi", "Bureau"] },
      { id: "h13-r2", name: "Chambre Vue Douro", image: "rooms/bright.jpg", capacity: 2, beds: "1 lit queen size", size: 23, pricePerNight: 5300, available: 2, amenities: ["Vue fleuve", "Machine à café"] },
      { id: "h13-r3", name: "Chambre Triple", image: "rooms/twin.jpg", capacity: 3, beds: "3 lits simples", size: 27, pricePerNight: 6000, available: 3, amenities: ["Wi-Fi", "Réfrigérateur"] }
    ]
  },
];

/* Prix « à partir de » = chambre la moins chère (calculé pour éviter les incohérences) */
HOTELS.forEach(function (hotel) {
  hotel.images = hotel.images.map(function (path) { return IMG + path; });
  hotel.rooms.forEach(function (room) { room.image = IMG + room.image; });
  hotel.pricePerNight = Math.min.apply(null, hotel.rooms.map(function (r) { return r.pricePerNight; }));
});

/* Règles tarifaires de la réservation (démonstration) */
const PRICING = {
  serviceFee: 500,        // frais de service fixes (MRU)
  cityTaxRate: 0.05,      // taxe de séjour : 5 % du sous-total
  breakfastPerGuest: 350  // option petit-déjeuner par personne et par nuit (MRU)
};
