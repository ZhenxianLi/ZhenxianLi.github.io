window.DETAILS = window.DETAILS || {};
window.DETAILS.dyno = {
  basis: "tool",
  lead: "Quatre voitures de série, dont deux électriques à batterie, ont été enregistrées sur un banc à rouleaux dans une chambre semi-anéchoïque en novembre 2025. Trois systèmes d’enregistrement fonctionnaient en même temps, avec la même disposition des voies et les mêmes scénarios pour chaque voiture.",

  card: [
    { label: "Question", text: "Enregistrer le son intérieur de voitures électriques, hybrides et thermiques dans les mêmes conditions contrôlées, pour des tests d’écoute et pour la comparaison entre motorisations." },
    { label: "Méthode", text: "Quatre voitures sur un banc à rouleaux dans une chambre semi-anéchoïque (bruit de fond de 22 dB(A)). Des microphones de pression acoustique, un casque binaural et une sphère à 19 microphones ont enregistré en parallèle." },
    { label: "Usage", text: "Les enregistrements fournissent les stimuli des tests d’écoute sur la tonalité, quatre voitures de la comparaison des sons intérieurs et le test sur voiture réelle de la décomposition spatiale." }
  ],

  facts: [
    { value: "4", label: "voitures : EV1, EV2, HEV, ICEV" },
    { value: "3", label: "systèmes d’enregistrement en parallèle" },
    { value: "4", label: "scénarios : WOT, POT, roue libre, conduite libre" },
    { value: "22 dB(A)", label: "niveau de bruit de fond de la chambre" },
    { value: "0,9 km/h par s", label: "rampe de vitesse du banc lors des essais WOT et POT" }
  ],

  sections: [
    { title: "Pourquoi les enregistrements ont été faits",
      paragraphs: [
        "Les tests d’écoute et les analyses sonores de cette thèse nécessitaient des enregistrements dans l’habitacle de voitures électriques, hybrides et thermiques, réalisés de la même manière. Sur un banc à rouleaux dans une chambre semi-anéchoïque, la vitesse et la charge sont imposées par l’essai, et la chambre ajoute elle-même peu de bruit. Chaque voiture a été enregistrée avec la même disposition des voies et les mêmes consignes d’accélérateur et de vitesse, de sorte que les voitures puissent être comparées directement."
      ] },
    { title: "Les voitures",
      paragraphs: [
        "Deux voitures électriques à batterie à roues arrière motrices (EV1, EV2), une hybride complète à roues avant motrices (HEV) et une voiture à essence dotée d’un système hybride léger 48 V (ICEV). Comme le système 48 V de l’ICEV n’entraîne pas les roues à position d’accélérateur constante, la voiture est traitée comme une voiture thermique ; sa boîte de vitesses manuelle était bloquée sur le troisième rapport.",
        "Les voitures ont été enregistrées entre le 12 et le 19 novembre 2025. La chambre a un niveau de bruit de fond de 22 dB(A). Le banc à rouleaux, à un seul essieu, a un rouleau de 1,83 m de diamètre."
      ],
      figures: [
        { src: "img/studies/dyno/chips.png", w: 538, h: 94,
          alt: "Quatre étiquettes : EV1 et EV2, électriques à batterie à roues arrière motrices ; HEV, hybride complète à roues avant motrices ; ICEV, voiture à essence à hybridation légère 48 V, en troisième rapport.",
          caption: "Les quatre voitures et les codes qui les désignent sur ce site." }
      ] },
    { title: "Trois systèmes d’enregistrement",
      paragraphs: [
        "Un système d’acquisition de données (SCADAS) a enregistré quatre microphones de pression acoustique ½ pouce placés près de la hauteur des oreilles, une paire sur un support à l’appui-tête du conducteur et une paire à la place arrière droite. Sur le même système se trouvaient un microphone en champ proche à côté d’un pneumatique de roue motrice, un accéléromètre triaxial sur le carter du moteur électrique ou du moteur thermique, et la vitesse du rouleau du banc ; aucune donnée CAN n’a été relevée. Les voitures HEV et ICEV avaient en outre un microphone derrière la sortie d’échappement.",
        "Le conducteur portait un casque binaural (HEAD acoustics SQuadriga II avec BHS II). Le signal d’une antenne sphérique de microphones à 19 capsules (Zylia ZM-1), placée sur le siège passager avant, a été converti hors ligne en Ambisonics du troisième ordre. Les trois systèmes n’ont pas d’horloge commune ; leurs enregistrements ont été alignés à l’aide d’un claquement de mains."
      ],
      figures: [
        { src: "img/studies/dyno/setup.png", w: 538, h: 253,
          alt: "Vue de dessus d’une voiture sur le rouleau du banc, avec les positions du casque binaural, des paires de microphones de pression acoustique aux places du conducteur et arrière droite, de la sphère à 19 microphones sur le siège passager, du microphone de pneumatique, de l’accéléromètre sur l’unité d’entraînement, du microphone d’échappement, et le contour du moteur thermique pour les voitures HEV et ICEV.",
          caption: "Où se trouvaient les capteurs. Le dessin montre une voiture à roues arrière motrices, comme EV1 et EV2 ; dans les voitures HEV et ICEV, l’essieu moteur, le rouleau, l’unité d’entraînement et le microphone de pneumatique se trouvaient à l’avant." }
      ] },
    { title: "Quatre scénarios",
      paragraphs: [
        "Lors des essais à pleine charge (WOT) et à charge partielle (POT), le banc augmentait la vitesse selon la même rampe linéaire d’environ 0,9 km/h par s (pour l’une des voitures électriques, de 7 à 112 km/h) ; l’accélérateur ne fixait que la charge. L’ICEV partait de 30 km/h en raison du troisième rapport bloqué. En roue libre, l’accélérateur était relâché et le banc entraînait la voiture sur la plage de vitesse. En conduite libre, le banc simulait la résistance à l’avancement sur route, et le conducteur fixait la vitesse et choisissait quand accélérer et décélérer."
      ],
      figures: [
        { src: "img/studies/dyno/scenarios.png", w: 538, h: 118,
          alt: "Liste des quatre scénarios : WOT, pleine charge sur une rampe du banc de 0,9 km/h par s ; POT, charge partielle sur la même rampe ; roue libre, sans accélérateur pendant que le banc balaie la plage de vitesse ; conduite libre, simulation de la résistance à l’avancement, le conducteur fixant la vitesse.",
          caption: "Les quatre scénarios réalisés avec chaque voiture." }
      ] },
    { title: "Où les données sont utilisées",
      paragraphs: [
        "De courts extraits de 3 s de ces enregistrements sont les stimuli des tests d’écoute sur la tonalité : la première expérience a utilisé 112 extraits enregistrés des quatre voitures, la seconde, des resynthèses stationnaires de ces extraits à sonie égale. Les quatre voitures entrent aussi dans la comparaison du son intérieur entre motorisations, à côté des enregistrements sur route de 36 voitures. Les enregistrements de l’antenne sphérique des deux voitures électriques à pleine charge constituent le test sur voiture réelle de la décomposition spatiale ; cette analyse n’est pas encore publiée."
      ] },
    { title: "Où en est le travail",
      paragraphs: [
        "Les mesures sont terminées. Les enregistrements sont en cours de préparation pour les analyses ultérieures de la thèse."
      ] }
  ],

  references: []
};
