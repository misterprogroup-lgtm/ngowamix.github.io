export const appData = {
  stats: [
    { value: "120+", label: "titres en vitrine" },
    { value: "18", label: "playlists d'ambiance" },
    { value: "6", label: "univers d'artistes" },
    { value: "100%", label: "écoute gratuite" }
  ],
  genres: [
    "Tous",
    "Ziglibithy",
    "Balafon Pop",
    "Akan Folk",
    "Percussions nobles",
    "Manding Groove",
    "Brass Roots"
  ],
  artists: [
    {
      id: "aicha-kassi",
      name: "Aïcha Kassi Ensemble",
      region: "Abidjan Lagunes",
      genre: "Ziglibithy",
      tagline: "Voix solaire, guitares chaudes et cadence urbaine.",
      bio: "Aïcha Kassi Ensemble fusionne énergie de maquis chic, cuivres modernes et héritage lagunaire pour créer un son élégant, festif et accessible.",
      monthlyListeners: "48 000 auditeurs",
      accent: "#ff9f1c"
    },
    {
      id: "griots-bouake",
      name: "Les Griots de Bouaké",
      region: "Gbêkê",
      genre: "Balafon Pop",
      tagline: "Balafons lumineux, refrains fédérateurs et tempo généreux.",
      bio: "Le collectif imagine une pop enracinée, portée par des balafons nerveux, des chœurs mixtes et une production propre pour la scène contemporaine.",
      monthlyListeners: "31 000 auditeurs",
      accent: "#c96f10"
    },
    {
      id: "nanan-sery",
      name: "Nanan Sery",
      region: "Agnéby-Tiassa",
      genre: "Akan Folk",
      tagline: "Cordes fines, voix nobles et textures modernes.",
      bio: "Nanan Sery écrit des chansons de transmission où proverbes akan, nappes douces et percussions fines se rencontrent avec délicatesse.",
      monthlyListeners: "26 000 auditeurs",
      accent: "#ffcb69"
    },
    {
      id: "kouame-ndri",
      name: "Kouamé N'Dri & Les Masques",
      region: "Yamoussoukro",
      genre: "Percussions nobles",
      tagline: "Rythmes cérémoniels réinventés pour la ville.",
      bio: "Entre percussions d'apparat, basse profonde et groove cinématographique, le groupe livre un son ample pensé pour la scène et l'écoute immersive.",
      monthlyListeners: "35 000 auditeurs",
      accent: "#8f4f06"
    },
    {
      id: "djeneba-fleuve",
      name: "Djénéba & Le Fleuve",
      region: "Sassandra-Marahoué",
      genre: "Manding Groove",
      tagline: "Voix souple, kora stylisée et pulsation raffinée.",
      bio: "Djénéba signe des morceaux fluides où spiritualité douce, groove élégant et refrains populaires invitent au voyage.",
      monthlyListeners: "29 000 auditeurs",
      accent: "#ffb703"
    },
    {
      id: "koroh-band",
      name: "Kôrôh Band",
      region: "Abidjan Plateau",
      genre: "Brass Roots",
      tagline: "Cuivres nobles, percussions roots et énergie scénique.",
      bio: "Pensé pour les grandes soirées, Kôrôh Band relie l'héritage populaire ivoirien à une esthétique premium, nerveuse et très visuelle.",
      monthlyListeners: "41 000 auditeurs",
      accent: "#f48c06"
    }
  ],
  albums: [
    {
      id: "rythmes-lagune",
      artistId: "aicha-kassi",
      title: "Rythmes de la Lagune",
      year: 2026,
      genre: "Ziglibithy",
      mood: "Dansant et lumineux",
      description: "Un album pensé pour les couchers de soleil sur la lagune, entre guitare brillante et chœurs fédérateurs.",
      accent: "#ff9f1c",
      trackIds: ["lagune-feu", "danse-adjoua"]
    },
    {
      id: "baoule-electrique",
      artistId: "griots-bouake",
      title: "Baoulé Électrique",
      year: 2026,
      genre: "Balafon Pop",
      mood: "Festif et noble",
      description: "Des balafons nerveux et une section rythmique moderne pour un pont direct entre fête populaire et design sonore actuel.",
      accent: "#d97904",
      trackIds: ["terre-gbeke", "coeur-kobenan"]
    },
    {
      id: "terre-akan",
      artistId: "nanan-sery",
      title: "Terre Akan",
      year: 2025,
      genre: "Akan Folk",
      mood: "Chaleureux et contemplatif",
      description: "Un disque de transmission, délicat, avec des refrains clairs et des textures qui laissent respirer la voix.",
      accent: "#ffcb69",
      trackIds: ["reine-komian", "voie-ebi"]
    },
    {
      id: "masques-lumiere",
      artistId: "kouame-ndri",
      title: "Masques & Lumière",
      year: 2025,
      genre: "Percussions nobles",
      mood: "Large et cinématographique",
      description: "Un projet ample où la puissance cérémonielle rencontre des lignes de basse modernes et des ambiances nocturnes.",
      accent: "#8f4f06",
      trackIds: ["masque-ivoire", "tambour-royal"]
    },
    {
      id: "route-fleuve",
      artistId: "djeneba-fleuve",
      title: "Route du Fleuve",
      year: 2026,
      genre: "Manding Groove",
      mood: "Souple et voyageur",
      description: "Des morceaux de route, de fête et de respiration, avec une élégance acoustique et une rythmique contemporaine.",
      accent: "#ffb703",
      trackIds: ["voix-sassandra", "pont-man"]
    },
    {
      id: "nuit-eburnie",
      artistId: "koroh-band",
      title: "Nuit d'Éburnie",
      year: 2026,
      genre: "Brass Roots",
      mood: "Nocturne et premium",
      description: "Une bande-son pour maquis chic et rooftops d'Abidjan, faite de cuivres amples, de breaks nerveux et de refrains directs.",
      accent: "#f48c06",
      trackIds: ["plateau-minuit", "parade-gold"]
    }
  ],
  tracks: [
    {
      id: "lagune-feu",
      artistId: "aicha-kassi",
      albumId: "rythmes-lagune",
      title: "Lagune en Feu",
      duration: "3:42",
      durationSeconds: 222,
      genre: "Ziglibithy",
      year: 2026,
      popularity: 95,
      tags: ["Tendance", "Dancefloor"],
      audioSrc: "./assets/audio/lagune-preview.wav"
    },
    {
      id: "danse-adjoua",
      artistId: "aicha-kassi",
      albumId: "rythmes-lagune",
      title: "Danse Adjoua",
      duration: "4:05",
      durationSeconds: 245,
      genre: "Ziglibithy",
      year: 2026,
      popularity: 88,
      tags: ["Nouveau"],
      audioSrc: "./assets/audio/eburnie-preview.wav"
    },
    {
      id: "terre-gbeke",
      artistId: "griots-bouake",
      albumId: "baoule-electrique",
      title: "Terre de Gbêkê",
      duration: "3:28",
      durationSeconds: 208,
      genre: "Balafon Pop",
      year: 2026,
      popularity: 90,
      tags: ["Hit"],
      audioSrc: "./assets/audio/heritage-preview.wav"
    },
    {
      id: "coeur-kobenan",
      artistId: "griots-bouake",
      albumId: "baoule-electrique",
      title: "Cœur Kobenan",
      duration: "3:54",
      durationSeconds: 234,
      genre: "Balafon Pop",
      year: 2026,
      popularity: 81,
      tags: ["Chorale"],
      audioSrc: "./assets/audio/lagune-preview.wav"
    },
    {
      id: "reine-komian",
      artistId: "nanan-sery",
      albumId: "terre-akan",
      title: "Reine Komian",
      duration: "4:18",
      durationSeconds: 258,
      genre: "Akan Folk",
      year: 2025,
      popularity: 87,
      tags: ["Essentiel"],
      audioSrc: "./assets/audio/eburnie-preview.wav"
    },
    {
      id: "voie-ebi",
      artistId: "nanan-sery",
      albumId: "terre-akan",
      title: "Voie Ebi",
      duration: "3:37",
      durationSeconds: 217,
      genre: "Akan Folk",
      year: 2025,
      popularity: 77,
      tags: ["Calme"],
      audioSrc: "./assets/audio/heritage-preview.wav"
    },
    {
      id: "masque-ivoire",
      artistId: "kouame-ndri",
      albumId: "masques-lumiere",
      title: "Masque d'Ivoire",
      duration: "4:12",
      durationSeconds: 252,
      genre: "Percussions nobles",
      year: 2025,
      popularity: 92,
      tags: ["Puissant"],
      audioSrc: "./assets/audio/heritage-preview.wav"
    },
    {
      id: "tambour-royal",
      artistId: "kouame-ndri",
      albumId: "masques-lumiere",
      title: "Tambour Royal",
      duration: "3:31",
      durationSeconds: 211,
      genre: "Percussions nobles",
      year: 2025,
      popularity: 79,
      tags: ["Percussif"],
      audioSrc: "./assets/audio/lagune-preview.wav"
    },
    {
      id: "voix-sassandra",
      artistId: "djeneba-fleuve",
      albumId: "route-fleuve",
      title: "Voix de Sassandra",
      duration: "3:49",
      durationSeconds: 229,
      genre: "Manding Groove",
      year: 2026,
      popularity: 86,
      tags: ["Voyage"],
      audioSrc: "./assets/audio/eburnie-preview.wav"
    },
    {
      id: "pont-man",
      artistId: "djeneba-fleuve",
      albumId: "route-fleuve",
      title: "Pont de Man",
      duration: "4:01",
      durationSeconds: 241,
      genre: "Manding Groove",
      year: 2026,
      popularity: 78,
      tags: ["Road trip"],
      audioSrc: "./assets/audio/heritage-preview.wav"
    },
    {
      id: "plateau-minuit",
      artistId: "koroh-band",
      albumId: "nuit-eburnie",
      title: "Plateau Minuit",
      duration: "3:45",
      durationSeconds: 225,
      genre: "Brass Roots",
      year: 2026,
      popularity: 94,
      tags: ["Nocturne"],
      audioSrc: "./assets/audio/lagune-preview.wav"
    },
    {
      id: "parade-gold",
      artistId: "koroh-band",
      albumId: "nuit-eburnie",
      title: "Parade Gold",
      duration: "4:10",
      durationSeconds: 250,
      genre: "Brass Roots",
      year: 2026,
      popularity: 84,
      tags: ["Premium"],
      audioSrc: "./assets/audio/eburnie-preview.wav"
    }
  ],
  playlists: [
    {
      id: "maquis-chic",
      title: "Maquis Chic",
      description: "Une sélection chic et festive pour les débuts de soirée.",
      trackIds: ["lagune-feu", "plateau-minuit", "terre-gbeke"],
      accent: "#ff9f1c"
    },
    {
      id: "route-abidjan-bouake",
      title: "Abidjan > Bouaké",
      description: "Des morceaux pour prendre la route sans perdre le groove.",
      trackIds: ["pont-man", "coeur-kobenan", "tambour-royal"],
      accent: "#ffcb69"
    },
    {
      id: "heritage-futur",
      title: "Héritage Futur",
      description: "Les titres où la tradition rencontre la production moderne.",
      trackIds: ["reine-komian", "masque-ivoire", "parade-gold"],
      accent: "#8f4f06"
    },
    {
      id: "lagune-aurore",
      title: "Lagune à l'Aurore",
      description: "Des textures douces pour écouter la ville se réveiller.",
      trackIds: ["danse-adjoua", "voix-sassandra", "voie-ebi"],
      accent: "#f4a261"
    }
  ],
  plans: [
    {
      id: "monthly",
      name: "Premium mensuel",
      price: 8000,
      cadence: "par mois",
      description: "Téléchargements illimités et accès immédiat."
    },
    {
      id: "annual",
      name: "Premium annuel",
      price: 5000,
      cadence: "par mois pendant 12 mois",
      description: "Le meilleur tarif pour les passionnés NGOWAMIX."
    }
  ]
};
