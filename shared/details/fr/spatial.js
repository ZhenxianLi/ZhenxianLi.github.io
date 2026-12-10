window.DETAILS = window.DETAILS || {};
window.DETAILS.spatial = {
  basis: "published",
  lead: "Une méthode qui sépare le bruit enregistré dans l’habitacle d’un véhicule entre les ordres de chaque unité d’entraînement et le reste, et qui conserve la direction de chaque partie. Elle a été testée avec une antenne sphérique de microphones dans une chambre anéchoïque.",

  card: [
    { label: "Question", text: "Le bruit intérieur peut-il être séparé entre les ordres de chaque unité d’entraînement et le reste, chaque partie conservant la direction d’où elle vient ?" },
    { label: "Méthode", text: "Le signal d’une sphère à 19 microphones est converti en Ambisonics du troisième ordre (16 canaux). Un suivi d’ordres, piloté par la vitesse de l’arbre, est appliqué à chaque canal ; le résidu constitue le reste." },
    { label: "Résultat", text: "Lors d’un essai en chambre anéchoïque, l’ordre séparé correspondait à l’ordre enregistré avec r = 0,975, et les deux parties conservaient leur direction à 4° près." }
  ],

  facts: [
    { value: "19", label: "microphones sur l’antenne sphérique" },
    { value: "ordre 3, 16 canaux", label: "Ambisonics" },
    { value: "≤ 4°", label: "erreur de direction lors de l’essai en chambre anéchoïque (0° pour l’ordre, 4° pour le résidu)" },
    { value: "r = 0,975", label: "ordre séparé par rapport à l’ordre enregistré, essai en chambre anéchoïque" }
  ],

  sections: [
    { title: "Question",
      paragraphs: [
        "Le bruit intérieur est habituellement décomposé en bruit du groupe motopropulseur, bruit de roulement et bruit aérodynamique. Dans une voiture électrique, les composantes tonales des unités d’entraînement, appelées ordres parce que leurs fréquences sont des multiples fixes d’une vitesse d’arbre, ne sont plus masquées par le bruit de combustion. Un ingénieur veut alors obtenir chaque ordre séparément, et savoir d’où il vient. Une tête artificielle binaurale fournit deux canaux et seulement des indices latéraux. Une antenne sphérique de microphones enregistre toute la sphère et peut être orientée après la mesure."
      ] },
    { title: "Méthode",
      paragraphs: [
        "Une antenne sphérique (Zylia ZM-1) enregistre le champ sonore. Ses signaux sont encodés en Ambisonics du troisième ordre : 16 canaux d’harmoniques sphériques (ordonnancement ACN, normalisation SN3D). La vitesse de chaque arbre donne sa phase. Pour chaque ordre, une amplitude lentement variable est estimée dans des fenêtres de 80 ms avec un recouvrement de 75 %, et le signal de l’ordre est reconstruit à partir de celle-ci. Le résidu est l’enregistrement moins les ordres ; il contient le bruit de roulement, le bruit aérodynamique et les autres bruits large bande.",
        "Ce suivi d’ordres s’applique à chaque canal avec la même phase d’arbre, si bien que les ordres et le résidu sont eux-mêmes des signaux Ambisonics. Une carte de l’énergie dans toutes les directions, sur une grille de 2°, montre ensuite d’où vient chaque partie. Deux ordres distants de moins de 1/80 ms = 12,5 Hz tombent dans la même estimation sur chaque canal. Pour ce cas, l’article ajoute un formateur de voies (LCMV) qui place des zéros sur l’autre moteur électrique et sur le bruit de fond avant le suivi, et le teste sur des scènes simulées à deux moteurs électriques."
      ],
      figures: [
        { src: "img/studies/spatial/schematic.png", w: 538, h: 134,
          alt: "Schéma : une sphère à 19 microphones, les 16 canaux Ambisonics, le suivi d’ordres sur chaque canal piloté par le régime, et deux sorties, les ordres des unités d’entraînement et le résidu de bruit de roulement et de bruit aérodynamique, chacune avec une direction.",
          caption: "La méthode. Les flèches sur les deux cercles représentent la direction conservée par chaque partie ; ce sont des symboles, pas des directions mesurées." }
      ] },
    { title: "Validation en chambre anéchoïque",
      paragraphs: [
        "Deux haut-parleurs dans une chambre anéchoïque ont diffusé un signal d’ordres synthétique semblable à celui d’un moteur thermique (ordres 1, 2, 4, 6 et 8, régime du moteur thermique montant de 900 à 3000 rpm) et un bruit indépendant à bande limitée. L’antenne a enregistré à 48 kHz trois segments de 10 secondes : bruit seul, ordres seuls, et les deux ensemble. La séparation du mélange a été comparée aux segments enregistrés seuls.",
        "L’ordre séparé correspondait à l’ordre enregistré avec une corrélation pondérée par l’énergie de 0,975 ; le résidu correspondait au bruit enregistré avec 0,88. L’ordre et le bruit enregistrés venaient de directions séparées de 90° : azimut −49° à une élévation de +3°, et azimut +39° à une élévation de −19°. Les parties séparées reproduisaient ces directions à 0° et 4° près sur la grille de 2°, avec des corrélations entre cartes de 1,00 et 0,99."
      ],
      figures: [
        { src: "img/studies/spatial/doa_anechoic.png", w: 268, h: 147,
          alt: "Deux cartes de direction, azimut de −180° à 180°, pour les ordres séparés et pour le résidu. Chacune présente une seule zone claire ; une croix rouge et un cercle sombre se trouvent en son centre, à environ −49° pour les ordres et à environ +39° pour le résidu.",
          caption: "Énergie en fonction de la direction pour les ordres séparés et pour le résidu lors de l’essai en chambre anéchoïque, normalisée au pic (jaune : valeur la plus élevée). La croix rouge marque le pic de la carte enregistrée avec cette seule source, le cercle, le pic de la partie séparée. Les lignes blanches en tirets sont des courbes de niveau." }
      ] },
    { title: "Limites",
      paragraphs: [
        "La méthode a été testée dans une chambre anéchoïque et dans des scènes simulées construites avec des réponses de salle mesurées dans une salle fortement amortie. Un habitacle de voiture ajoute des réflexions, du son rayonné par les panneaux et un bruit de roulement diffus. L’article soutient que le suivi d’ordres y reste valable, et que les zéros du formateur de voies perdent en profondeur à mesure que le son direct de l’autre moteur électrique s’affaiblit par rapport à ses réflexions. L’orientation de l’antenne suppose des sources ponctuelles ; une unité d’entraînement rayonne sur une zone. Avec une antenne d’environ 5 cm de rayon, la pleine résolution du troisième ordre couvre environ 0,8 à 3 kHz ; les bandes latérales de l’onduleur autour de 10 kHz se situent au-dessus de la limite de repliement."
      ] },
    { title: "État",
      paragraphs: [
        "La méthode, les scènes simulées à deux moteurs électriques et l’essai en chambre anéchoïque sont publiés dans l’article du Forum Acusticum 2026 ci-dessous. L’article ne contient aucune mesure dans une voiture."
      ] }
  ],

  references: [
    { text: "Z. Li (2026). Order-Based Spatial Decomposition in Higher-Order Ambisonics for Vehicle Interior Noise Analysis. Forum Acusticum 2026, Graz.",
      link: "https://www.researchgate.net/publication/414380572_ORDER-BASED_SPATIAL_DECOMPOSITION_IN_HIGHER-ORDER_AMBISONICS_FOR_VEHICLE_INTERIOR_NOISE_ANALYSIS" }
  ]
};
