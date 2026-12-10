window.DETAILS = window.DETAILS || {};
window.DETAILS.tonality = {
  basis: "unpublished",
  lead: "Les indicateurs de tonalité s’accordent-ils avec la tonalité que les auditeurs perçoivent dans le bruit intérieur des voitures électriques, hybrides et thermiques ? Deux tests d’écoute ont comparé trois indicateurs aux notes moyennes de tonalité, d’abord sur des enregistrements originaux en habitacle, puis sur des sons contrôlés construits à partir de ces enregistrements.",

  card: [
    { label: "Question", text: "Les indicateurs de tonalité s’accordent-ils avec la tonalité que les auditeurs perçoivent dans le bruit intérieur des voitures électriques, hybrides et thermiques ?" },
    { label: "Méthode", text: "33 auditeurs ont noté 112 enregistrements originaux en habitacle ; 19 auditeurs ont noté trois fois 48 sons contrôlés. Les notes moyennes ont été mises en corrélation avec la tonalité d’Aures, la tonalité de Sottek et la sonie tonale de Sottek." },
    { label: "Résultat", text: "Sur les sons contrôlés, r = 0,79 à 0,88. Sur les enregistrements originaux, r = 0,55 à 0,73 : les indicateurs expliquent 31 à 54 % de la variance des notes (meilleur r possible : 0,93)." }
  ],

  facts: [
    { value: "33 · 112", label: "Exp. 1 : auditeurs · enregistrements originaux" },
    { value: "19 · 48 × 3", label: "Exp. 2 : auditeurs · sons contrôlés, notés chacun 3 fois" },
    { value: "0,88", label: "r le plus élevé : sonie tonale de Sottek, sons contrôlés" },
    { value: "0,55", label: "r le plus faible : tonalité de Sottek, enregistrements originaux" },
    { value: "0,93 · 0,98", label: "meilleur r possible : Exp. 1 · Exp. 2" }
  ],

  sections: [
    { title: "Question",
      paragraphs: [
        "Les composantes tonales, comme les ordres d’un moteur thermique ou d’un moteur électrique, donnent au bruit intérieur un caractère tonal. Les ingénieurs le mesurent avec des indicateurs de tonalité. L’étude examine dans quelle mesure trois de ces indicateurs suivent la tonalité que rapportent les auditeurs, pour le bruit intérieur de deux voitures électriques (EV1, EV2), d’une voiture hybride (HEV) et d’une voiture thermique (ICEV)."
      ] },
    { title: "Deux expériences d’écoute",
      paragraphs: [
        "Les sons proviennent d’enregistrements en habitacle des quatre voitures à pleine charge et à charge partielle, à la place du conducteur et à la place arrière. Des extraits de 3 s y ont été découpés entre 20 et 100 km/h (EV de 20 à 100, HEV de 30 à 100, ICEV de 40 à 100 km/h).",
        "Dans l’Exp. 1, 33 auditeurs ont noté 112 de ces extraits tels qu’ils avaient été enregistrés (les enregistrements originaux), chacun une fois. Dans l’Exp. 2, 19 auditeurs ont noté 48 sons contrôlés, chacun trois fois. Un son contrôlé conserve le spectre moyenné dans le temps d’un extrait, avec des phases aléatoires, ajoute des composantes tonales stables à bande étroite à ses pics spectraux, et il est égalisé en sonie avec les autres.",
        "Les auditeurs notaient la tonalité sur un curseur codé de 0 à 100, avec un bruit à large bande comme point d’ancrage pour 0 et un son pur de 1 kHz comme point d’ancrage pour 100."
      ],
      figures: [
        { src: "img/studies/tonality/method.png", w: 1008, h: 180,
          alt: "Quatre voitures EV1, EV2, HEV et ICEV ; Exp. 1 avec 33 auditeurs et 112 enregistrements originaux ; deux spectrogrammes avant et après resynthèse et des lignes montrant la sonie égalisée ; Exp. 2 avec 19 auditeurs et 48 sons notés 3 fois ; un curseur de notation de 0 à 100.",
          caption: "Les deux expériences. Les spectrogrammes montrent un extrait EV1 avant et après la resynthèse : une composante tonale qui dérive et s’interrompt dans l’enregistrement devient une seule raie stable. Les lignes à droite montrent la sonie des 48 extraits avant et après égalisation en sonie, avec une couleur par voiture." }
      ] },
    { title: "Trois indicateurs",
      paragraphs: [
        "La tonalité d’Aures (T_A) est le modèle de tonalité d’Aures. La tonalité de Sottek (T_HMS) et la sonie tonale de Sottek (N_tonal) sont issues du modèle d’audition de Sottek de l’ECMA-418-2. La tonalité de Sottek donne la valeur de la bande auditive où la tonalité est la plus élevée ; la sonie tonale additionne la sonie de la partie tonale sur toutes les bandes. Les trois indicateurs ont été calculés avec SQAT."
      ] },
    { title: "Résultats",
      paragraphs: [
        "Chaque indicateur a été mis en corrélation avec la note moyenne de chaque son. Le meilleur r possible est la racine carrée de la fiabilité des notes moyennes : aucun indicateur ne peut faire mieux que l’accord des auditeurs entre eux. Il valait 0,93 dans l’Exp. 1 et 0,98 dans l’Exp. 2.",
        "Sur les sons contrôlés de l’Exp. 2, r valait 0,87 pour la tonalité d’Aures, 0,79 pour la tonalité de Sottek et 0,88 pour la sonie tonale de Sottek. Sur les enregistrements originaux de l’Exp. 1, r valait 0,67 ; 0,55 et 0,73. Sur les enregistrements, les indicateurs expliquent donc 31 à 54 % de la variance des notes. Deux extraits ICEV à pleine charge et à 60 km/h étaient des valeurs aberrantes extrêmes pour la tonalité de Sottek et ont été exclus de son ajustement et du calcul de son r (n = 110)."
      ],
      figures: [
        { src: "img/studies/tonality/scatter_exp1.png", w: 492, h: 370,
          alt: "Trois nuages de points de la note moyenne en fonction de la tonalité d’Aures, de la tonalité de Sottek et de la sonie tonale de Sottek pour 112 enregistrements originaux, avec r = 0,67 ; 0,55 et 0,73.",
          caption: "Exp. 1 : note moyenne de 33 auditeurs en fonction de chaque indicateur, un point par extrait (112), avec une couleur par voiture. Les droites sont des ajustements linéaires par les moindres carrés. Les deux marqueurs creux sont des valeurs aberrantes extrêmes de la tonalité de Sottek, exclues de l’ajustement et du calcul de r." },
        { src: "img/studies/tonality/scatter_exp2.png", w: 492, h: 370,
          alt: "Trois nuages de points de la note moyenne en fonction des trois mêmes indicateurs pour 48 sons contrôlés, avec r = 0,87 ; 0,79 et 0,88.",
          caption: "Exp. 2 : note moyenne de 19 auditeurs (trois notes chacun) en fonction de chaque indicateur, un point par son contrôlé (48), avec une couleur par voiture et des ajustements linéaires par les moindres carrés. Aucun son n’était une valeur aberrante extrême. Les axes sont les mêmes que dans l’Exp. 1." },
        { src: "img/studies/tonality/scatter_legend.png", w: 1008, h: 27,
          alt: "Légende : bleu clair EV1, bleu foncé EV2, vert HEV, orange ICEV, un cercle creux pour les valeurs aberrantes extrêmes, une ligne foncée pour l’ajustement linéaire.",
          caption: "Légende des deux figures en nuages de points. Les valeurs aberrantes extrêmes se situent en dessous de Q1 − 3 IQR ou au-dessus de Q3 + 3 IQR d’un indicateur." }
      ] },
    { title: "Pourquoi les indicateurs fonctionnent moins bien sur les enregistrements",
      paragraphs: [
        "Un extrait original contient en moyenne environ quatre composantes tonales, et la plus forte représente moins de la moitié de la sonie tonale. La tonalité de Sottek ne retient que la bande auditive où la tonalité est la plus élevée. Dans l’exemple ci-dessous, cette bande contient 10 % de la sonie tonale, et 90 % se trouvent dans d’autres bandes que l’indicateur ne prend pas en compte. Sur l’ensemble des extraits de l’Exp. 1, la part médiane située hors de cette bande est elle aussi d’environ 90 %.",
        "L’erreur augmente avec le nombre de composantes tonales. Pour chaque voiture, le résidu de l’ajustement de la note sur la tonalité de Sottek croît avec le nombre de composantes tonales (r = 0,61, Exp. 1, ensemble des 33 auditeurs). Pour la sonie tonale de Sottek, qui additionne toutes les bandes, la même relation est faible (r = 0,29)."
      ],
      figures: [
        { src: "img/studies/tonality/why.png", w: 1008, h: 224,
          alt: "À gauche, un diagramme en barres de la part de sonie tonale par bande auditive pour un extrait HEV à 90 km/h, où la bande la plus importante, à 10 %, est signalée. À droite, deux nuages de points du résidu de l’ajustement en fonction du nombre de composantes tonales moins la moyenne de la voiture, avec r = 0,61 pour la tonalité de Sottek et r = 0,29 pour la sonie tonale de Sottek.",
          caption: "À gauche : part de la sonie tonale moyennée dans le temps dans chaque bande auditive pour un extrait typique de l’Exp. 1 (HEV, pleine charge, place du conducteur, 90 km/h) ; la barre foncée est la bande que retient la tonalité de Sottek. À droite : Exp. 1, note moins valeur ajustée en fonction du nombre de composantes tonales d’un extrait moins la moyenne de sa voiture ; moyennes par voiture retirées des deux variables, un point par extrait, droites des moindres carrés ; les marqueurs creux sont des valeurs aberrantes extrêmes, exclues du calcul de r." }
      ] },
    { title: "Autres remarques",
      paragraphs: [
        "Pour chaque voiture, la sonie tonale de Sottek suit de près les notes des sons contrôlés (r = 0,94 à 0,96, Exp. 2). Deux mesures standard de la proéminence d’une composante tonale isolée ont aussi été calculées : selon le rapport de proéminence (PR), deux des 112 enregistrements présentent une composante tonale proéminente ; selon le rapport ton sur bruit (TNR), aucun."
      ] },
    { title: "Où en est le travail",
      paragraphs: [
        "Les expériences et l’analyse sont terminées, et un article de revue est en préparation ; les chiffres de cette page proviennent de son analyse, avec 19 auditeurs dans l’Exp. 2. L’article du Forum Acusticum 2026 présentait une analyse antérieure de ces tests, avec des chiffres différents."
      ] }
  ],

  references: [
    { text: "Z. Li, E. Parizet (2026). Evaluation of Psychoacoustic Tonality Models for Cabin Noise Across Vehicle Powertrains. Forum Acusticum 2026, Graz.",
      link: "https://www.researchgate.net/publication/414382635_EVALUATION_OF_PSYCHOACOUSTIC_TONALITY_MODELS_FOR_CABIN_NOISE_ACROSS_VEHICLE_POWERTRAINS" },
    { text: "Article de revue en préparation.", link: "" }
  ]
};
