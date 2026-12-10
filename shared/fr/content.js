window.SITE_FR = {
  person: {
    role: "Doctorant en psychoacoustique, acoustique et audio",
    affiliation: "Laboratoire Vibrations Acoustique (LVA), INSA Lyon, France",
    bio: "J’étudie comment le son intérieur des véhicules électriques influence la manière dont les conducteurs perçoivent et contrôlent leur vitesse. Ma thèse fait partie de GAP_NOISE, un réseau doctoral Marie Skłodowska-Curie.",
    links: [
      { label: "Courriel" }
    ]
  },

  research: {
    label: "Recherche doctorale",
    eyebrow: "Boucle de recherche",
    question: "Comment le son des véhicules électriques influence-\u2060t-\u2060il le conducteur ?",
    intro: "La vitesse et la charge d’une voiture déterminent le son dans son habitacle. Le conducteur entend ce son et agit sur les pédales, et la vitesse change à nouveau. Chaque étude porte sur une étape de cette boucle.",
    note: "Un simulateur de conduite ferme la boucle en laboratoire.",
    hintHover: "Survolez une étape ou une étude pour en savoir plus. Cliquez sur une étude pour ouvrir sa page.",
    hintTouch: "Touchez une étape ou une étude pour en savoir plus. Touchez de nouveau une étude pour ouvrir sa page."
  },

  stages: [
    { id: "vehicle", label: "Véhicule", note: "vitesse, charge, motorisation",
      text: "La vitesse, la charge et la motorisation, électrique ou thermique, déterminent le son que produit une voiture." },
    { id: "sound", label: "Son intérieur", note: "composantes tonales, bruit de roulement et de vent",
      text: "Dans l’habitacle, les composantes tonales du moteur électrique ou thermique se mêlent au bruit de roulement et au bruit aérodynamique." },
    { id: "perception", label: "Perception", note: "ce que le conducteur entend",
      text: "Le conducteur entend ce son et s’en sert pour juger la voiture et sa vitesse." },
    { id: "action", label: "Action", note: "pédales et volant",
      text: "Le conducteur agit sur les pédales et le volant, et l’état du véhicule change." }
  ],

  status: { paper: "Article", web: "Site web", progress: "En cours" },
  cta: { paper: "Lire l’article", web: "Visiter le site", pending: "Lien à venir" },

  studies: [
    { id: "dyno", kind: "Mesure",
      title: "Enregistrer quatre voitures sur banc à rouleaux", short: "Enregistrements au banc",
      summary: "Quatre voitures, dont deux électriques, ont été enregistrées sur un banc à rouleaux semi-anéchoïque avec trois systèmes de microphones en même temps, des montées en régime à pleine charge jusqu’à la conduite libre." },
    { id: "simulator", kind: "Outil",
      title: "Un simulateur de conduite pour l’étude du son", short: "Simulateur de conduite",
      summary: "Construit pour cette thèse : images CARLA, modèle de véhicule Amesim, son intérieur synthétisé en temps réel, et enregistrement de la conduite, de la fréquence cardiaque et de la conductance cutanée." },
    { id: "spatial", kind: "Méthode",
      title: "Décomposition spatiale du bruit intérieur", short: "Décomposition spatiale",
      summary: "Un suivi d’ordres sur une sphère Ambisonics de 19 microphones sépare le bruit intérieur en ordres des unités d’entraînement et en bruit de roulement et de vent, chacun avec sa direction." },
    { id: "soundq", kind: "Analyse",
      title: "Son intérieur de 17 voitures électriques et 19 thermiques", short: "Son EV et ICEV",
      summary: "Sonie et contenu tonal dans l’habitacle de 17 voitures électriques et de 19 voitures thermiques, comparés à la même vitesse. L’analyse est en cours de révision pour la thèse." },
    { id: "lisqm", kind: "Ressource",
      title: "LISQM", short: "LISQM",
      summary: "Une liste d’implémentations open source d’indicateurs psychoacoustiques et de qualité sonore." },
    { id: "tonality", kind: "Tests d’écoute",
      title: "Indicateurs de tonalité et jugements d’auditeurs", short: "Indicateurs de tonalité",
      summary: "Deux tests d’écoute vérifient dans quelle mesure les indicateurs de tonalité prédisent la tonalité que les auditeurs entendent dans des voitures électriques, hybrides et thermiques.",
      note: "Article de revue en préparation" },
    { id: "jnd", kind: "Expérience",
      title: "Percevoir un changement de vitesse", short: "Changement de vitesse",
      summary: "À 100 km/h, les observateurs ont perçu un changement de vitesse de 1,9 km/h avec le son d’une voiture thermique, de 3,5 km/h avec celui d’une voiture électrique et de 5,2 km/h sans son." },
    { id: "holding", kind: "Expérience",
      title: "Maintenir une vitesse sans compteur", short: "Maintien de la vitesse",
      summary: "Vingt-cinq conducteurs ont maintenu 40 et 100 km/h, compteur de vitesse visible ou masqué, sans son, avec le seul bruit de roulement et de vent, avec le son d’une voiture électrique ou avec celui d’une voiture thermique.",
      note: "Article de revue en préparation" },
    { id: "driving", kind: "Expérience",
      title: "Conduire en ville avec différents sons intérieurs", short: "Conduite en ville",
      summary: "Les mêmes conducteurs ont traversé une ville simulée dans une voiture électrique silencieuse, une voiture électrique au moteur audible et une voiture thermique. Ce qu’ils ont dit est comparé à leur façon de conduire.",
      note: "Article de revue en préparation" }
  ],

  other: {
    heading: "Autres recherches",
    intro: "Deux projets en audio spatial, en dehors de la thèse.",
    projects: [
      { id: "pinna", kind: "Prépublication",
        title: "Repères denses du pavillon de l’oreille sur des maillages 3D de la tête",
        text: "Les fonctions de transfert relatives à la tête (HRTF) individuelles peuvent être calculées à partir d’un scan 3D de la tête ; la chaîne de calcul a besoin de points de repère sur l’oreille. L’estimateur place 205 repères sur le pavillon avec une erreur de 1,65 mm (55 sujets, validation croisée). La variation que cette erreur produit sur la HRTF simulée vaut environ un tiers de la différence entre deux personnes.",
        team: "Avec Yi Zhu et Yuanyuan Bao.",
        links: [{ label: "Prépublication" }, { label: "Code" }] },
      { id: "srir", kind: "Projet de master et article de conférence",
        title: "Extrapoler une réponse impulsionnelle de salle spatiale",
        text: "Une réponse impulsionnelle de salle en Ambisonics d’ordre élevé, mesurée en une position, est déplacée vers d’autres positions de source et d’auditeur. La méthode des sources images, appliquée à la géométrie de la salle, donne la direction, le retard et le niveau du son direct et des premières réflexions ; la réponse mesurée est tournée, retardée et mise à l’échelle en conséquence. Le son direct a été bien extrapolé, les premières réflexions moins précisément.",
        team: "Projet de master à l’Université d’Édimbourg (2023) ; article avec Thomas McKenzie à la Linux Audio Conference 2025, Lyon.",
        links: [{ label: "Article" }, { label: "Rapport de master" }, { label: "Code" }] }
    ]
  },

  inPreparation: [
    "Indicateurs de tonalité et tests d’écoute avec le son intérieur de voitures électriques, hybrides et thermiques (article de revue)",
    "Perception et contrôle de la vitesse avec le son de véhicules électriques et thermiques, quatre expériences (article de revue)"
  ],

  funding: "Ce projet a reçu un financement du programme Horizon Europe de la Commission européenne dans le cadre de la convention de subvention n° 101073014."
};
