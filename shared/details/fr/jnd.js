window.DETAILS = window.DETAILS || {};
window.DETAILS.jnd = {
  basis: "published",
  lead: "Quel est le plus petit changement de vitesse qu’une personne peut percevoir, et le son dans l’habitacle le modifie-t-il ? Trente observateurs ont comparé des paires de vidéos de conduite sans son, avec le son de voiture électrique (EV) et avec le son de voiture thermique (ICEV).",

  card: [
    { label: "Question", text: "Quel est le plus petit changement de vitesse qu’une personne peut percevoir, et le son intérieur le réduit-il ?" },
    { label: "Méthode", text: "30 observateurs ont comparé des paires de vidéos d’autoroute d’environ 7 s, à 40 et à 100 km/h, et ont choisi la plus rapide. Une procédure adaptative en escalier a déterminé le seuil différentiel (JND)." },
    { label: "Résultat", text: "Sans son, le JND était environ deux fois plus grand. À 100 km/h, il était de 1,9 km/h avec le son de voiture thermique, de 3,5 avec le son de voiture électrique et de 5,2 sans son (après exclusion des valeurs aberrantes)." }
  ],

  facts: [
    { value: "30", label: "observateurs" },
    { value: "40 et 100 km/h", label: "vitesses de référence" },
    { value: "×2,2 et ×1,9", label: "JND sans son comparé au JND avec son, à 40 et à 100 km/h" },
    { value: "1,9 km/h", label: "JND à 100 km/h avec le son de voiture thermique (après exclusion des valeurs aberrantes)" }
  ],

  sections: [
    { title: "Question",
      paragraphs: [
        "Un conducteur juge la vitesse d’après ce qu’il voit, ressent et entend. Dans une voiture thermique, les ordres du moteur thermique montent avec la vitesse ; dans une voiture électrique, le son intérieur est plus faible et comporte moins de composantes tonales de ce type. L’étude mesure la plus petite différence de vitesse qu’une personne peut percevoir, le seuil différentiel (JND), dans trois conditions de son intérieur : sans son, son de voiture électrique et son de voiture thermique."
      ] },
    { title: "Méthode",
      paragraphs: [
        "À chaque essai, l’observateur regardait deux vidéos en vue subjective d’une autoroute rectiligne, d’environ 7 s chacune, l’une à la vitesse de référence et l’autre plus rapide de Δv, puis indiquait laquelle était la plus rapide. L’ordre des deux vidéos était contrebalancé. Chaque vidéo commençait à un endroit différent de la route, afin que le paysage ne donne pas la réponse. Trente observateurs ont participé ; ils regardaient et ne conduisaient pas.",
        "Δv suivait une procédure adaptative en escalier 2-down/1-up avec des pas de PEST : il diminuait après deux bonnes réponses consécutives et augmentait après une erreur. Le JND d’un escalier est la moyenne de ses six dernières inversions, après suppression d’une inversion aberrante. Les vitesses de référence étaient de 40 et 100 km/h. Les deux sons de véhicule étaient des modèles sonores avec le même bruit de pneumatiques et le même bruit aérodynamique ; le son de voiture thermique était plus fort d’environ 7 dB(A)."
      ],
      figures: [
        { src: "img/studies/jnd/method.png", w: 794, h: 180,
          alt: "Deux vidéos d’autoroute d’environ 7 s aux vitesses v et v plus delta v, avec v égal à 40 ou 100 km/h, la question de savoir quelle vidéo était la plus rapide, et une procédure adaptative en escalier dont la ligne marque le JND. En dessous, les trois conditions de son : sans son, son de voiture électrique, son de voiture thermique.",
          caption: "La tâche. Deux vidéos, une question et un escalier qui converge vers la plus petite différence perçue (JND). Les sons du test d’écoute sont des rendus distincts, et non les sons du simulateur de conduite utilisé dans les études ultérieures." }
      ] },
    { title: "Résultats",
      paragraphs: [
        "À 40 km/h, le JND moyen était de 2,72 km/h sans son, de 1,19 km/h avec le son de voiture électrique et de 1,24 km/h avec le son de voiture thermique. À 100 km/h, il était de 5,15 ; 3,48 et 1,93 km/h. Sans son, le JND valait 2,2 fois (40 km/h) et 1,9 fois (100 km/h) la moyenne des deux conditions avec son. Une ANOVA à mesures répétées a mis en évidence un effet du son à chaque vitesse (40 km/h : F(2, 28) = 8,96, p = 0,006 ; 100 km/h : F(2, 50) = 10,07, p = 0,0007). À 40 km/h, les deux sons de véhicule ne différaient pas.",
        "Ce sont des moyennes après exclusion des valeurs aberrantes. À 40 km/h, dix observateurs avaient chacun un escalier qui ne s’est pas établi à un niveau stable (neuf sans son, un avec le son de voiture électrique) ; toutes leurs données à 40 km/h ont été retirées. Ensuite, les JND situés à plus de 1,5 écart interquartile au-delà des quartiles ont été traités comme des valeurs aberrantes. Il reste ainsi 15 observateurs à 40 km/h et 26 à 100 km/h.",
        "Dans cet échantillon, après exclusion des valeurs aberrantes, le JND à 100 km/h était plus faible avec le son de voiture thermique qu’avec le son de voiture électrique (test t apparié, p = 0,016 ; 0,048 après correction de Bonferroni). Avec l’ensemble des 30 observateurs, la même comparaison donne p = 0,18 ; cette différence dépend donc de l’exclusion des valeurs aberrantes."
      ],
      figures: [
        { src: "img/studies/jnd/jnd.png", w: 480, h: 300,
          alt: "JND en km/h sans son, avec le son de voiture électrique et avec le son de voiture thermique, à 40 et à 100 km/h. Chaque observateur est un point, des lignes grises relient un même observateur d’une condition à l’autre, un demi-violon montre la distribution et un losange noir avec des barres indique la moyenne. Moyennes : à 40 km/h, 2,72 ; 1,19 et 1,24 ; à 100 km/h, 5,15 ; 3,48 et 1,93. Un crochet entre le son de voiture électrique et le son de voiture thermique à 100 km/h indique p = 0,016 (après exclusion des valeurs aberrantes).",
          caption: "JND par observateur après exclusion des valeurs aberrantes (n = 15 à 40 km/h, 26 à 100 km/h). Losanges : moyennes avec intervalles de confiance à 95 %. p : test t apparié, son de voiture thermique comparé au son de voiture électrique à 100 km/h, échantillon après exclusion des valeurs aberrantes ; avec l’ensemble des 30 observateurs, p = 0,18." }
      ] },
    { title: "Un indice possible : la hauteur",
      paragraphs: [
        "L’article a comparé la sonie, l’acuité, la rugosité et la force de fluctuation à la vitesse de référence et à la vitesse supérieure d’un JND. Elles varient trop peu, ou pas de façon régulière, pour expliquer pourquoi le son de voiture thermique a donné le JND le plus faible à 100 km/h.",
        "Le son de voiture thermique comporte une composante tonale nette, le deuxième ordre du moteur thermique, à 142 Hz à 100 km/h. Sa fréquence augmente de 1,42 Hz par km/h, si bien qu’un changement de 1,93 km/h, le JND avec le son de voiture thermique, la déplace d’environ 2,7 Hz, soit 1,9 %. Le son de voiture électrique n’a aucune composante tonale dans cette bande de fréquences. L’article propose cette hauteur comme indice ; l’expérience ne l’a pas testée directement."
      ],
      figures: [
        { src: "img/studies/jnd/tone.png", w: 300, h: 300,
          alt: "Spectres entre environ 126 et 173 Hz. Le son de voiture thermique à 100 km/h présente un pic près de 142 Hz ; à 104 km/h, le pic se situe près de 148 Hz. Le son de voiture électrique ne présente aucun pic dans cette bande. Étiquette : plus 1,42 Hz par km/h.",
          caption: "Spectres des stimuli : son de voiture thermique à 100 et 104 km/h, son de voiture électrique à 100 km/h. Niveau en dB par rapport au plus élevé des spectres. La fréquence de la composante tonale augmente de 1,42 Hz par km/h." }
      ] },
    { title: "Limites",
      paragraphs: [
        "Les observateurs regardaient des vidéos et ne conduisaient pas, si bien que l’étude mesure la perception et non le contrôle de la vitesse ; l’étude sur le maintien de la vitesse franchit ce pas. La plupart des observateurs étaient des étudiants en ingénierie âgés de 20 à 25 ans qui connaissaient mieux les voitures thermiques que les voitures électriques. Les stimuli étaient des rendus distincts des modèles sonores du simulateur de conduite : leurs composantes tonales et leurs niveaux diffèrent de ceux du simulateur (dans le simulateur, la composante tonale du son de voiture thermique monte de 1,8 Hz par km/h)."
      ] }
  ],

  references: [
    { text: "Z. Li, E. Parizet, C. Colangeli (2026). The Influence of Interior Noise on Just-Noticeable Speed Differences in Conventional and Electric Vehicles. SAE Technical Paper 2026-01-0671, 14th International Styrian Noise, Vibration & Harshness Congress.",
      link: "https://doi.org/10.4271/2026-01-0671" },
    { text: "Code de l’expérience et de l’analyse (GitHub, licence MIT).",
      link: "https://github.com/ZhenxianLi/Driving-Speed-JND", label: "Voir le code" },
    { text: "Stimuli audio et vidéo (Zenodo, CC BY 4.0).",
      link: "https://doi.org/10.5281/zenodo.20617493", label: "Écouter les stimuli" }
  ]
};
