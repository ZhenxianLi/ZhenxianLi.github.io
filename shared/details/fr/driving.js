window.DETAILS = window.DETAILS || {};
window.DETAILS.driving = {
  basis: "unpublished",
  lead: "Vingt-cinq conducteurs ont traversé une ville simulée avec trois sons intérieurs. Ce qu’ils ont dit de chaque aspect de leur conduite est mis en regard de ce qu’ils ont fait.",

  card: [
    { label: "Question", text: "Le son intérieur change-t-il la façon dont on conduit en ville, et les déclarations des conducteurs correspondent-elles à leur conduite ?" },
    { label: "Méthode", text: "25 conducteurs dans un simulateur, trois sons sur la même voiture : une conduite de référence, puis une conduite libre en ville de dix courses de taxi à 30 km/h. Notes après chaque son." },
    { label: "Résultat", text: "Sans les composantes tonales du moteur, les conducteurs ont donné une note plus basse à leur sensation de vitesse et davantage de démarrages au feu rouge ont atteint 30 km/h (les deux après correction) ; ils ont aussi davantage dépassé 30 km/h (valeurs aberrantes exclues, non corrigé). Le suivi de véhicule et le freinage ne différaient pas." }
  ],

  facts: [
    { value: "25", label: "conducteurs, chacun avec les trois sons" },
    { value: "10", label: "courses de taxi par son dans la conduite libre en ville" },
    { value: "3,68 contre 5,16", label: "sensation de vitesse (1 à 7), bruit de fond seul contre son de voiture électrique (p = 0,039 après correction de Holm)" },
    { value: "13 sur 25", label: "ont désigné le bruit de fond seul comme le son avec lequel ils ont le plus souvent dépassé 30 km/h sans s’en rendre compte" }
  ],

  sections: [
    { title: "Question",
      paragraphs: [
        "Le fait que l’on puisse entendre ou non les composantes tonales du moteur d’une voiture électrique change-t-il la conduite en ville, et les conducteurs s’en aperçoivent-ils ? Trois sons fonctionnaient avec un même modèle de véhicule. « Bruit de fond seul » est le bruit de roulement et le bruit aérodynamique de la voiture électrique sans composantes tonales du moteur, proche d’une voiture électrique silencieuse ; « son de voiture électrique » comporte des composantes tonales audibles du moteur ; « son de voiture thermique » est un son de moteur thermique. Sur cette page, les différences sont calculées comme bruit de fond seul moins son de voiture électrique."
      ] },
    { title: "Conducteurs et conduites",
      paragraphs: [
        "Les 25 conducteurs de l’étude sur le maintien de la vitesse ont conduit un bloc par son, dans un ordre équilibré, avec le compteur de vitesse visible. Dans la conduite de référence, ils suivaient un parcours de 5,0 km avec des limitations de 30 à 90 km/h, cinq feux rouges et aucune circulation, puis suivaient une voiture de tête sur 3,4 km. La conduite libre en ville comprenait dix courses de taxi dans une ville avec circulation, piétons et une limitation à 30 km/h. Après chaque bloc, les conducteurs notaient des énoncés de 1 à 7."
      ],
      figures: [
        { src: "img/studies/driving/drives.png", w: 502, h: 171,
          alt: "Deux plans vus de dessus : la conduite de référence, un parcours en boucle avec des feux de circulation numérotés ; la conduite libre en ville, un quadrillage de pâtés de maisons.",
          caption: "Les deux conduites. À gauche : le parcours de la conduite de référence. À droite : la ville de la conduite libre en ville." }
      ] },
    { title: "Vitesse",
      paragraphs: [
        "Ce qu’ils ont dit : après la conduite de référence, les conducteurs ont noté de 1 à 7 à quel point les sons avaient changé chaque aspect de leur conduite. Pour « Vitesse (maintien de la vitesse cible, vitesse en virage) », 16 sur 25 ont donné une note de 5 à 7 (moyenne 4,76). Dans la conduite libre en ville, « Même occupé(e) par la carte et la circulation, j’avais encore une assez bonne idée de ma vitesse » a reçu une note de 3,68 avec le bruit de fond seul, de 5,16 avec le son de voiture électrique et de 5,32 avec le son de voiture thermique (différence −1,48, p = 0,039 après correction de Holm).",
        "Ce qu’ils ont fait : l’ampleur de l’excès de vitesse par course (exploratoire), l’intégrale dans le temps de la vitesse au-dessus de 30 km/h, était de 27,8 km/h · s avec le bruit de fond seul contre 16,2 avec le son de voiture électrique (son de voiture thermique 22,8) ; +11,6 [2,7 ; 20,4], plus élevée chez 16 conducteurs sur 21, p = 0,013. Sur l’ensemble des 25 conducteurs : la vitesse maximale par course était plus élevée de 1,77 km/h [0,69 ; 2,85] avec le bruit de fond seul (p = 0,036 après correction de Holm)."
      ],
      figures: [
        { src: "img/studies/driving/said_1_speed.png", w: 428, h: 251,
          alt: "Une rangée de 25 carrés, dont 16 foncés ; l’énoncé sur la sensation de vitesse ; notes moyennes de 3,7 pour le bruit de fond seul, 5,2 pour le son de voiture électrique et 5,3 pour le son de voiture thermique.",
          caption: "Ce qu’ils ont dit. Carrés : un par conducteur, note à la fin de la conduite de référence ; foncé = 5 à 7 (les sons l’ont changé), bleu moyen = 4, clair = 1 à 3. En dessous : note moyenne par son dans la conduite libre en ville avec son intervalle de confiance à 95 %, n = 25 ; différences entre les sons testées par des tests de Wilcoxon." },
        { src: "img/studies/driving/did_1_speed.png", w: 428, h: 251,
          alt: "Ampleur de l’excès de vitesse par course en km/h · s pour le bruit de fond seul, le son de voiture électrique et le son de voiture thermique : un point par conducteur, distributions, et moyennes reliées par une ligne ; la moyenne est la plus élevée avec le bruit de fond seul.",
          caption: "Ce qu’ils ont fait. Ampleur de l’excès de vitesse par course dans la conduite libre en ville : un point par conducteur, distribution, moyenne (losange) avec intervalle de confiance à 95 % ; valeurs aberrantes exclues (n = 21), test t apparié p = 0,013, non corrigé. La ligne sous le graphique donne le résultat du manuscrit pour l’ensemble des 25 conducteurs." }
      ] },
    { title: "Sensation d’accélération",
      paragraphs: [
        "Ce qu’ils ont dit : 16 sur 25 ont estimé que les sons changeaient « Démarrage et accélération » (moyenne 4,44). « À chaque démarrage (en quittant un arrêt ou un feu rouge), je sentais clairement à quelle vitesse la voiture accélérait » a reçu les notes 4,04 ; 5,04 et 5,28 (−1,00, p = 0,009, non corrigé).",
        "Ce qu’ils ont fait : après un feu rouge, 44,9 % des démarrages ont atteint 30 km/h avec le bruit de fond seul contre 32,1 % avec le son de voiture électrique (son de voiture thermique 39,1 %) ; +12,8 points [5,2 ; 20,4], plus élevé pour 20 conducteurs, plus bas pour 3 et égal pour 2 ; p = 0,002, p = 0,042 après correction de Holm. Sur l’ensemble des 25 conducteurs : la vitesse 5 s après le départ était plus élevée de 1,39 km/h (p = 0,018, non corrigé)."
      ],
      figures: [
        { src: "img/studies/driving/said_2_pulling_away.png", w: 428, h: 251,
          alt: "Une rangée de 25 carrés, dont 16 foncés ; l’énoncé sur la sensation de l’accélération ; notes moyennes de 4,0 pour le bruit de fond seul, 5,0 pour le son de voiture électrique et 5,3 pour le son de voiture thermique.",
          caption: "Ce qu’ils ont dit. Carrés comme ci-dessus ; note moyenne par son dans la conduite libre en ville avec intervalle de confiance à 95 %, n = 25. L’énoncé figure sans l’exemple entre parenthèses." },
        { src: "img/studies/driving/did_2_pulling_away.png", w: 428, h: 251,
          alt: "Part des démarrages au feu rouge atteignant 30 km/h, en pourcentage, par conducteur et par son ; la moyenne est la plus élevée avec le bruit de fond seul et la plus basse avec le son de voiture électrique.",
          caption: "Ce qu’ils ont fait. Démarrages après un feu rouge ayant atteint 30 km/h : un point par conducteur, moyenne avec intervalle de confiance à 95 % ; aucune valeur aberrante (n = 25), test t apparié p = 0,002, non corrigé. La ligne sous le graphique donne le résultat du manuscrit pour l’ensemble des 25 conducteurs, non corrigé." }
      ] },
    { title: "Distance de suivi",
      paragraphs: [
        "Ce qu’ils ont dit : 7 sur 25 ont estimé que les sons changeaient leur distance de suivi (moyenne 3,40). « Lorsque je suivais une autre voiture dans la circulation, la distance que je gardais me semblait sûre » a reçu les notes 4,56 ; 4,80 et 4,88 (−0,24, p = 0,20).",
        "Ce qu’ils ont fait : le temps intervéhiculaire derrière les autres voitures était de 6,01 s, 5,80 s et 5,68 s ; +0,21 s [−0,32 ; 0,74], p = 0,42 (n = 23). Aucune différence."
      ],
      figures: [
        { src: "img/studies/driving/said_3_following.png", w: 428, h: 251,
          alt: "Une rangée de 25 carrés, dont 7 foncés ; l’énoncé sur une distance de suivi sûre ; notes moyennes proches pour les trois sons.",
          caption: "Ce qu’ils ont dit. Carrés comme ci-dessus ; note moyenne par son dans la conduite libre en ville avec intervalle de confiance à 95 %, n = 25." },
        { src: "img/studies/driving/did_3_following.png", w: 428, h: 251,
          alt: "Temps intervéhiculaire en secondes par conducteur et par son ; les trois moyennes sont proches.",
          caption: "Ce qu’ils ont fait. Temps intervéhiculaire derrière les autres voitures : un point par conducteur, moyenne avec intervalle de confiance à 95 % ; valeurs aberrantes exclues (n = 23), test t apparié p = 0,42, non corrigé." }
      ] },
    { title: "Freinage et arrêt",
      paragraphs: [
        "Ce qu’ils ont dit : 3 sur 25 ont estimé que les sons changeaient « Freinage et arrêt (feux rouges, arrêt de la voiture de devant) » (moyenne 2,84). « À l’approche de l’arrêt, je pouvais ralentir sereinement et m’arrêter en douceur d’un seul coup (sans freinage brusque ni à-coups répétés) » a reçu les notes 4,52 ; 4,56 et 4,88 (−0,04, p = 0,86).",
        "Ce qu’ils ont fait : le 90e centile de la décélération sur les 50 m finaux avant la destination était de 2,68 m/s², 2,75 m/s² et 2,76 m/s² ; −0,07 [−0,31 ; 0,18], p = 0,57 (n = 25). Aucune différence. Selon une mesure exploratoire, la vitesse 40 m avant la destination était plus élevée de 1,45 km/h avec le bruit de fond seul (p = 0,010)."
      ],
      figures: [
        { src: "img/studies/driving/said_4_braking.png", w: 428, h: 251,
          alt: "Une rangée de 25 carrés, dont 3 foncés ; l’énoncé sur un arrêt en douceur ; notes moyennes proches pour les trois sons.",
          caption: "Ce qu’ils ont dit. Carrés comme ci-dessus ; note moyenne par son dans la conduite libre en ville avec intervalle de confiance à 95 %, n = 25. L’énoncé figure sans l’exemple entre parenthèses." },
        { src: "img/studies/driving/did_4_braking.png", w: 428, h: 251,
          alt: "90e centile de la décélération en m/s² par conducteur et par son ; les trois moyennes sont proches.",
          caption: "Ce qu’ils ont fait. 90e centile de la décélération sur les 50 m finaux : un point par conducteur, moyenne avec intervalle de confiance à 95 % ; aucune valeur aberrante (n = 25), test t apparié p = 0,57, non corrigé. La ligne en dessous donne un résultat exploratoire pour l’ensemble des 25 conducteurs." }
      ] },
    { title: "Les quatre mesures de conduite",
      paragraphs: [
        "Conduite libre en ville. Un conducteur dont une valeur quelconque dépassait 1,5 fois l’écart interquartile a été retiré de la mesure concernée. Tests t appariés calculés pour cette comparaison, non corrigés pour les tests multiples."
      ],
      table: {
        head: ["Aspect", "Mesure", "Bruit de fond seul / EV / ICEV", "Bruit de fond seul − EV [IC à 95 %]", "n", "p"],
        rows: [
          ["Vitesse", "Ampleur de l’excès de vitesse par course (km/h · s au-dessus de 30 km/h)", "27,8 / 16,2 / 22,8", "+11,6 [2,7 ; 20,4]", "21", "0,013"],
          ["Sensation d’accélération", "Démarrages au feu rouge atteignant 30 km/h (%)", "44,9 / 32,1 / 39,1", "+12,8 [5,2 ; 20,4]", "25", "0,002"],
          ["Distance de suivi", "Temps intervéhiculaire derrière les autres voitures (s)", "6,01 / 5,80 / 5,68", "+0,21 [−0,32 ; 0,74]", "23", "0,42"],
          ["Freinage et arrêt", "90e centile de la décélération, 50 m finaux (m/s²)", "2,68 / 2,75 / 2,76", "−0,07 [−0,31 ; 0,18]", "25", "0,57"]
        ]
      } },
    { title: "Votes à la fin",
      paragraphs: [
        "Après la conduite libre en ville, chaque conducteur a répondu à plusieurs questions en désignant un son. « Le plus souvent au-dessus de 30 km/h sans m’en rendre compte » : bruit de fond seul 13, son de voiture électrique 9, son de voiture thermique 3 (test multinomial exact, p = 0,038, non ajusté). « Souhaité dans ma propre voiture, en ville » : 3, 10 et 10 ; 23 sur 25 ont désigné un son, 2 n’avaient pas de préférence (p = 0,111)."
      ],
      figures: [
        { src: "img/studies/driving/votes.png", w: 502, h: 298,
          alt: "Décompte des points par son pour deux questions : le plus souvent au-dessus de 30 km/h sans s’en rendre compte, 13 bruit de fond seul, 9 son de voiture électrique, 3 son de voiture thermique ; souhaité dans ma propre voiture en ville, 3, 10 et 10.",
          caption: "Votes de fin de conduite, un son par conducteur (n = 25 ; pour la deuxième question, 2 n’avaient pas de préférence)." }
      ] },
    { title: "Précautions",
      paragraphs: [
        "Ce qu’ils ont dit et ce qu’ils ont fait ne sont comparés qu’au niveau du groupe : la différence de notes d’un conducteur ne prédisait pas la différence de conduite du même conducteur (aucune corrélation ne restait significative après correction). Les estimations par les conducteurs de leur propre vitesse par rapport à la limitation ne différaient pas entre les sons (tous les p ≥ 0,34). Les tests après exclusion des valeurs aberrantes ne sont pas corrigés ; les résultats corrigés du manuscrit utilisent l’ensemble des 25 conducteurs. Avec le bruit de fond seul, la décélération moyenne sur les 50 m finaux était plus élevée de 0,11 m/s² et la voiture s’arrêtait 1,2 m plus loin de la destination (non corrigé, non représenté)."
      ] }
  ],

  references: [
    { text: "Article de revue en préparation.", link: "" }
  ]
};
