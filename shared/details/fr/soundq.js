window.DETAILS = window.DETAILS || {};
window.DETAILS.soundq = {
  basis: "unpublished",
  lead: "En quoi le son intérieur des voitures électriques diffère-t-il de celui des voitures thermiques ? Les données sont des enregistrements sur route de 17 voitures électriques et de 19 voitures thermiques de série ; 17 et 12 d’entre elles, respectivement, sont comparées sur la plage de vitesse.",

  card: [
    { label: "Question", text: "En quoi le son intérieur des voitures électriques (EV) diffère-t-il de celui des voitures thermiques (ICEV) à la même vitesse ?" },
    { label: "Données", text: "Enregistrements sur route de 36 voitures de série, 17 EV et 19 ICEV, avec une tête artificielle sur le siège passager. Sonie selon le modèle d’audition de l’ECMA-418-2." },
    { label: "État", text: "À vitesse égale et à pleine charge, la sonie dans les habitacles des EV représentait 50 à 66 % de celle des habitacles des ICEV. L’analyse du contenu tonal est en cours de révision." }
  ],

  facts: [
    { value: "36", label: "voitures de série enregistrées sur route" },
    { value: "17 et 19", label: "voitures électriques et voitures thermiques" },
    { value: "20–100 km/h", label: "plage de vitesse de la comparaison" },
    { value: "50–66 %", label: "sonie des habitacles des EV par rapport à celle des habitacles des ICEV, à vitesse égale, à pleine charge" }
  ],

  sections: [
    { title: "Question",
      paragraphs: [
        "Les conducteurs de voitures thermiques entendent des ordres du moteur thermique qui montent avec la vitesse. Les voitures électriques n’ont pas de moteur thermique. L’étude décrit en quoi le son intérieur des voitures électriques de série diffère de celui des voitures thermiques, en niveau et en contenu tonal, sur la plage de vitesse."
      ] },
    { title: "Données",
      paragraphs: [
        "Le jeu de données comprend des enregistrements sur route de 36 voitures de série : 17 voitures électriques et 19 voitures thermiques. Le son a été enregistré par une tête artificielle sur le siège passager. Les voitures thermiques ont été enregistrées de 2013 à 2015 et les voitures électriques à partir de 2018. Les deux classes diffèrent aussi par la catégorie de véhicule et par les pneumatiques.",
        "Quatre autres voitures ont été mesurées sur un banc à rouleaux. Elles ne font pas partie de la comparaison présentée sur cette page."
      ] },
    { title: "Méthode",
      paragraphs: [
        "La sonie a été calculée avec le modèle d’audition de l’ECMA-418-2. Pour chaque voiture, la sonie d’une montée en régime à pleine charge a été moyennée par intervalles de vitesse de 2 km/h, ce qui donne une courbe par voiture. Les passages répétés d’une même voiture ont été regroupés, de sorte que chaque voiture ne compte qu’une fois.",
        "Pour les voitures d’une même classe, la médiane de ces courbes et les 50 % centraux des voitures décrivent la classe. Six des voitures thermiques n’avaient pas de signal de vitesse et l’enregistrement à pleine charge d’une septième était écrêté, si bien que la comparaison en fonction de la vitesse porte sur 17 voitures électriques et 12 voitures thermiques. Les statistiques sont descriptives."
      ] },
    { title: "Résultat : sonie",
      paragraphs: [
        "À la même vitesse et à pleine charge, la sonie de la voiture électrique médiane représentait 50 à 66 % de celle de la voiture thermique médiane, par bandes de 20 km/h, de 20 à 100 km/h. La sonie des voitures électriques augmentait régulièrement avec la vitesse.",
        "Les deux classes ont été enregistrées à des années d’intervalle et diffèrent par plus que la motorisation ; la différence ne peut donc pas être attribuée à la seule motorisation."
      ],
      figures: [
        { src: "img/studies/soundq/loudness.png", w: 404, h: 262,
          alt: "Sonie en sone en fonction de la vitesse du véhicule, de 20 à 100 km/h, à pleine charge : la courbe des voitures thermiques se situe au-dessus de celle des voitures électriques à toutes les vitesses.",
          caption: "Sonie des montées en régime à pleine charge en fonction de la vitesse. Lignes : médiane de 17 voitures électriques et de 12 voitures thermiques ; bandes : les 50 % centraux des voitures." }
      ] },
    { title: "Contenu tonal : en cours de révision",
      paragraphs: [
        "Sur route, les voitures électriques avaient aussi moins de contenu tonal que les voitures thermiques, et à pleine charge une plus grande part de ce contenu se situait au-dessus de 1 kHz. L’analyse du contenu tonal est refaite pour la thèse avec une autre mesure, la sonie tonale du même modèle d’audition ; aucune valeur n’est donc donnée ici. Cette page sera mise à jour lorsque cette analyse sera terminée."
      ] }
  ],

  references: []
};
