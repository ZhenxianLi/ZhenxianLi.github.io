window.DETAILS = window.DETAILS || {};
window.DETAILS.holding = {
  basis: "unpublished",
  lead: "Un conducteur peut-il maintenir une vitesse à l’oreille ? Vingt-cinq conducteurs ont maintenu 40 et 100 km/h dans un simulateur de conduite, pendant deux minutes à chaque fois, compteur de vitesse visible ou masqué, dans quatre conditions de son intérieur.",

  card: [
    { label: "Question", text: "Avec quelle stabilité les conducteurs peuvent-ils maintenir une vitesse sans compteur de vitesse, et dans quelle mesure le son intérieur les y aide-t-il ?" },
    { label: "Méthode", text: "25 conducteurs ont maintenu 40 et 100 km/h pendant 120 s sur une route droite simulée, compteur de vitesse visible ou masqué, dans les conditions sans son, bruit de fond seul, son de voiture électrique ou son de voiture thermique." },
    { label: "Résultat", text: "Compteur de vitesse masqué : par rapport à la condition sans son, la variabilité de la vitesse a diminué de 62 % avec le son de voiture électrique, de 52 % avec le son de voiture thermique et de 42 % avec le bruit de fond seul (condition conduite lors d’une séance ultérieure)." }
  ],

  facts: [
    { value: "25", label: "conducteurs" },
    { value: "−62 %", label: "variabilité de la vitesse avec le son de voiture électrique par rapport à la condition sans son, compteur de vitesse masqué" },
    { value: "−52 %", label: "variabilité de la vitesse avec le son de voiture thermique par rapport à la condition sans son, compteur de vitesse masqué" },
    { value: "+10 km/h", label: "dépassement moyen à 100 km/h sans son, non remarqué par les conducteurs" },
    { value: "ET ≈ 1,8 × JND", label: "variabilité de la vitesse maintenue par rapport au changement de vitesse perceptible de l’autre étude" }
  ],

  sections: [
    { title: "Tâche",
      paragraphs: [
        "La tâche suit Merat & Jamson (2011). Sur une route droite sans circulation, le conducteur accélérait depuis l’arrêt jusqu’à 40 km/h et appuyait sur un bouton du volant lorsqu’il jugeait la vitesse atteinte. À partir de ce moment, la vitesse devait être maintenue pendant 120 s. Il en allait de même à 100 km/h puis, après un ralentissement, de nouveau à 40 km/h. Un parcours comprenait donc trois phases de maintien.",
        "Chaque condition sonore formait un bloc de deux parcours : le premier avec le compteur de vitesse visible, le second avec le compteur masqué. Le modèle de véhicule était le même dans toutes les conditions. Les mesures sont l’écart-type (ET) de la vitesse dans chaque phase de maintien de 120 s et le biais, c’est-à-dire la vitesse moyenne moins la vitesse cible."
      ],
      figures: [
        { src: "img/studies/holding/task.png", w: 794, h: 171,
          alt: "Vitesse en fonction du temps : de 0 à 40 km/h, maintien pendant 120 s, montée à 100 km/h, maintien pendant 120 s, descente à 40 km/h, maintien pendant 120 s, puis arrêt. Des triangles bleus marquent l’appui « vitesse atteinte » au début de chaque phase de maintien. À droite, un cadran de compteur de vitesse avec la mention « visible », ou un disque sombre avec un point d’interrogation et la mention « masqué ». En dessous : 25 conducteurs, route droite, d’après Merat & Jamson 2011, quatre conditions sonores.",
          caption: "La tâche, en schéma : trois phases de maintien de 120 s à 40, 100 et 40 km/h, chacune commençant lorsque le conducteur appuyait sur le bouton. Chaque condition sonore a été conduite avec le compteur de vitesse visible et avec le compteur masqué." }
      ] },
    { title: "Conditions sonores",
      paragraphs: [
        "Les conditions sonores étaient présentées au casque : sans son, bruit de fond seul, son de voiture électrique ou son de voiture thermique. Les sons sont des modèles sonores d’une voiture électrique et d’une voiture thermique, synthétisés en temps réel, et non des enregistrements d’une voiture particulière. Le bruit de fond seul est le bruit de roulement et le bruit aérodynamique de la voiture électrique sans les composantes tonales de son moteur, ce qui est proche d’une voiture électrique silencieuse. Le son de voiture électrique y ajoute des composantes tonales audibles du moteur.",
        "Les conditions sans son, son de voiture électrique et son de voiture thermique ont été conduites lors d’une même séance. Le bruit de fond seul a été ajouté plus tard : 23 conducteurs l’ont conduit 10 à 98 jours après leur séance principale, et les comparaisons qui le concernent sont donc confondues avec la séance."
      ] },
    { title: "Le son rend la vitesse maintenue plus stable",
      paragraphs: [
        "Compteur de vitesse masqué et sans son, l’ET de la vitesse maintenue était de 6,4 km/h (moyenne géométrique sur les conducteurs, à partir des trois phases de maintien). Par rapport à la condition sans son, il a diminué de 42 % avec le bruit de fond seul (rapport 0,58, IC à 95 % [0,51 ; 0,66], 25 conducteurs sur 25), de 62 % avec le son de voiture électrique (rapport 0,38, [0,31 ; 0,46], 25 conducteurs sur 25) et de 52 % avec le son de voiture thermique (rapport 0,48, [0,41 ; 0,57], 24 conducteurs sur 25). Les réductions obtenues avec le son de voiture électrique et avec le son de voiture thermique sont significatives après correction de Holm.",
        "Avec le compteur de vitesse visible, l’ET n’était que de 0,9 à 1,4 km/h. Le son de voiture électrique l’a encore réduit, de 25 % (p corrigé = 0,043) ; avec le son de voiture thermique, il était inférieur de 23 %, ce qui n’est pas significatif après correction (p = 0,006, p corrigé = 0,062)."
      ],
      figures: [
        { src: "img/studies/holding/benefits.png", w: 794, h: 61,
          alt: "Variabilité de la vitesse (ET) par rapport à la condition sans son, compteur de vitesse masqué : −42 % bruit de fond seul, −62 % son de voiture électrique, −52 % son de voiture thermique.",
          caption: "Variation de l’ET de la vitesse maintenue par rapport à la condition sans son, compteur de vitesse masqué, n = 25. Rapports appariés du résumé des trois phases de maintien (moyenne de ln ET sur les trois phases de maintien), après transformation inverse. Le bruit de fond seul a été conduit lors d’une séance ultérieure." }
      ] },
    { title: "Dans quel sens dérive la vitesse maintenue",
      paragraphs: [
        "À 40 km/h, les conducteurs roulaient trop vite dans les quatre conditions, de 4 à 18 % de la vitesse cible en moyenne, et les conditions sonores ne différaient pas significativement. À 100 km/h, les conducteurs sans son se stabilisaient environ 10 km/h au-dessus de la vitesse cible (+9,9 km/h, IC à 95 % [0,1 ; 19,8]), tandis qu’avec les trois sons ils se situaient de 2,5 à 6,8 km/h en dessous.",
        "Les conducteurs n’ont pas remarqué ce dépassement. Interrogés ensuite pour savoir s’ils avaient roulé plus lentement ou plus vite que la vitesse cible (−3 à +3), ils ont donné des réponses proches de zéro dans toutes les conditions (0,05 sans son)."
      ],
      figures: [
        { src: "img/studies/holding/drift.png", w: 794, h: 364,
          alt: "Deux graphiques, phases de maintien à 40 km/h et phase de maintien à 100 km/h : vitesse moins vitesse cible, en % de la vitesse cible, en fonction du temps dans la phase de maintien, de 0 à 120 s, pour les conditions sans son, bruit de fond seul, son de voiture électrique et son de voiture thermique. À 40 km/h, toutes les courbes se situent au-dessus de la vitesse cible, la condition sans son étant la plus haute au début de la phase de maintien. À 100 km/h, la condition sans son se situe environ 10 % au-dessus de la vitesse cible et les trois sons quelques pour cent en dessous.",
          caption: "Moyenne sur les 25 conducteurs de la vitesse moins la vitesse cible, en % de la vitesse cible, compteur de vitesse masqué ; intervalles de 0,5 s lissés par une moyenne glissante de 2 s. À 40 km/h, les deux phases de maintien sont moyennées. Le bruit de fond seul a été conduit lors d’une séance ultérieure." }
      ] },
    { title: "Fréquence cardiaque",
      paragraphs: [
        "La fréquence cardiaque a été enregistrée avec une ceinture thoracique. Pendant que les conducteurs maintenaient une vitesse, aucune différence entre deux sons n’était significative. Les moyennes par condition se situaient entre 75,2 et 76,7 battements par minute. La plus grande différence entre deux sons d’une même séance était de +1,4 battement par minute (son de voiture thermique par rapport à la condition sans son, compteur de vitesse visible ; IC à 95 % : −0,1 à 3,0, n = 23) ; avec le compteur de vitesse masqué, la même comparaison donnait +0,4 (−0,9 à 1,7). Exprimée en variation par rapport au repos précédant le parcours, la fréquence cardiaque ne différait pas non plus ; pour cette comparaison, seuls 8 à 16 conducteurs avaient une période de repos assez longue pour être utilisée."
      ] },
    { title: "Maintien de la vitesse face à sa perception",
      paragraphs: [
        "La dernière figure met en regard l’ET de la vitesse maintenue dans cette étude et le seuil différentiel (JND) de l’étude sur la perception d’un changement de vitesse, tous deux en % de la vitesse. Chaque point est une moyenne pour une condition sonore et une vitesse : l’ET en moyenne géométrique avec le compteur de vitesse masqué, et le JND moyen de cette étude après exclusion des valeurs aberrantes. Le bruit de fond seul n’a pas de JND et n’est pas représenté. Une droite des moindres carrés passant par l’origine donne ET ≈ 1,8 × JND.",
        "Les deux études portaient sur des personnes différentes : seuls trois des 25 conducteurs faisaient partie des 30 observateurs, si bien que la figure compare des groupes. La tendance commune oppose les conditions avec son à la condition sans son. Les deux sons de véhicule se classent différemment dans les deux tâches : le son de voiture thermique a donné le JND le plus bas à 100 km/h, tandis que le son de voiture électrique a donné la vitesse la plus stable à 40 km/h (première phase de maintien, rapport des ET ICEV/EV 1,55, p = 0,008, non significatif après correction)."
      ],
      figures: [
        { src: "img/studies/holding/link.png", w: 390, h: 424,
          alt: "Nuage de points : ET de la vitesse maintenue, en % de la vitesse cible, en fonction du JND, en % de la vitesse, pour les conditions sans son, son de voiture électrique et son de voiture thermique à 40 km/h (cercles) et à 100 km/h (carrés). La condition sans son se situe en haut à droite, les sons de véhicule en bas à gauche. Une droite passant par l’origine porte la mention « ajustement par l’origine : ET ≈ 1,8 × JND ».",
          caption: "Six moyennes par condition. y : ET de la vitesse maintenue en moyenne géométrique sur 25 conducteurs, compteur de vitesse masqué. x : JND calculé comme la moyenne des inversions de la procédure en escalier, moyennes après exclusion des valeurs aberrantes de l’étude JND (n = 15 à 40 km/h, 26 à 100 km/h). Droite : ajustement par les moindres carrés passant par l’origine. Personnes différentes dans les deux études." }
      ] },
    { title: "Limites",
      paragraphs: [
        "Le parcours avec compteur de vitesse masqué suivait toujours le parcours avec compteur visible, si bien que les deux conditions de compteur diffèrent aussi par l’entraînement ; les sons sont comparés au sein d’une même condition de compteur. Les conducteurs savaient quel son ils entendaient. L’étude JND utilisait des rendus distincts et moins forts des sons, et ses observateurs comparaient des séquences séparées de quelques secondes."
      ] }
  ],

  references: [
    { text: "Article de revue en préparation.", link: "" },
    { text: "N. Merat, H. Jamson (2011). A driving simulator study to examine the role of vehicle acoustics on drivers' speed perception. In Proceedings of the Sixth International Driving Symposium on Human Factors in Driver Assessment, Training and Vehicle Design (pp. 226–232). University of Iowa.",
      link: "https://doi.org/10.17077/drivingassessment.1401" }
  ]
};
