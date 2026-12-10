window.DETAILS = window.DETAILS || {};
window.DETAILS.simulator = {
  basis: "tool",
  lead: "Un simulateur de conduite à base fixe construit pour cette thèse, dans lequel le son intérieur change tandis que la voiture reste la même.",

  card: [
    { label: "Usage", text: "Expériences de conduite dans lesquelles seul le son intérieur change : maintien d’une vitesse, conduite de référence avec limitations de vitesse et feux rouges, et conduite libre en ville dans la circulation." },
    { label: "Composants", text: "Un modèle Amesim d’une voiture électrique, un son intérieur synthétisé en temps réel en Python, un rendu visuel par CARLA, un volant et des pédales, un casque, et l’enregistrement des données de conduite et des données physiologiques." },
    { label: "État", text: "Utilisé dans trois expériences de conduite avec les mêmes 25 conducteurs, de juillet à novembre 2026. Décrit dans les manuscrits d’articles de revue en préparation." }
  ],

  facts: [
    { value: "3", label: "sons intérieurs sur le même modèle de véhicule : son de voiture électrique, son de voiture thermique, bruit de fond seul" },
    { value: "60 Hz", label: "fréquence de calcul du modèle de véhicule et d’enregistrement de la conduite" },
    { value: "3440 × 1440", label: "pixels sur un seul écran ultra-large, champ de vision de 110°" },
    { value: "±1 dB", label: "niveau à l’oreille par rapport au signal synthétisé, vérifié avec une tête artificielle" }
  ],

  sections: [
    { title: "Objectif",
      paragraphs: [
        "Les études de conduite de cette thèse cherchent à savoir si le son intérieur modifie la manière de conduire. Le son doit donc changer tandis que tout le reste demeure identique : le simulateur utilise un seul modèle de dynamique du véhicule, celui d’une voiture électrique, dans toutes les conditions sonores, et synthétise le son intérieur en temps réel à partir de l’état de ce modèle."
      ] },
    { title: "Les composants",
      paragraphs: [
        "Le modèle de véhicule est un modèle Amesim d’une voiture électrique à batterie (145 kW, environ 1420 kg, transmission à un seul rapport), exporté sous forme de functional mock-up unit (FMU) et exécuté à 60 Hz. Il transmet la vitesse, la vitesse de rotation et la charge issue des pédales au moteur de rendu sonore.",
        "L’image est rendue par CARLA 0.9.16 sur un moniteur ultra-large (3440 × 1440 pixels, champ de vision horizontal de 110°), avec un compteur de vitesse et un compte-tours en bas de l’écran. Le conducteur utilise un volant Thrustmaster T300RS et ses pédales ; leurs commandes sont renvoyées au modèle de véhicule.",
        "Le programme est écrit en Python. La position, la vitesse, l’accélération et les commandes des pédales et du volant sont enregistrées à 60 Hz. La fréquence cardiaque (ceinture thoracique) et l’activité électrodermale (bracelet) sont enregistrées en parallèle, synchronisées par le Lab Streaming Layer (LSL). Les conducteurs remplissent un questionnaire après chaque bloc sonore."
      ],
      figures: [
        { src: "img/studies/simulator/architecture.png", w: 720, h: 576,
          alt: "Schéma fonctionnel : le volant et les pédales du conducteur alimentent le modèle de véhicule ; le modèle de véhicule envoie la vitesse, la vitesse de rotation et la charge issue des pédales au moteur de rendu sonore, qui dispose de trois sons (son de voiture électrique, son de voiture thermique, bruit de fond seul) et les diffuse au casque ; l’image montre la conduite de référence et la conduite libre en ville ; une bande d’enregistrement consigne la position, la vitesse, l’accélération, la fréquence cardiaque, l’activité électrodermale et le questionnaire.",
          caption: "Architecture du simulateur. Les trois sons fonctionnent sur le même modèle de dynamique du véhicule ; seul le son change d’une condition à l’autre." }
      ] },
    { title: "Comment le son suit la voiture",
      paragraphs: [
        "Le moteur de rendu sonore est une synthèse en temps réel fondée sur des enregistrements. Il utilise des modèles sonores à la position du conducteur : les composantes tonales sous forme d’amplitudes d’ordres en fonction de la vitesse de rotation, et le bruit large bande sous forme de spectres en fonction de la vitesse du véhicule ou de la vitesse de rotation. Les sons sont des modèles ; ils ne reproduisent pas une voiture en particulier.",
        "Dans le son de voiture électrique, quatre ordres du moteur électrique suivent son régime (77,3 rpm par km/h), avec des composantes de l’onduleur et avec un bruit de roulement et un bruit aérodynamique qui suivent la vitesse du véhicule. Le bruit de fond seul est le son de voiture électrique dont les ordres du moteur électrique et les composantes de l’onduleur sont désactivés. Le son de voiture thermique suit un régime virtuel du moteur thermique de 55 rpm par km/h, maintenu au ralenti à 900 rpm en dessous de 16,4 km/h, sans changement de rapport.",
        "Le niveau des composantes tonales suit la charge issue des pédales, soit la plus grande valeur entre la position de l’accélérateur et 0,7 fois la position du frein : −6 dB sans pédale enfoncée, 0 dB à pleine charge. Le bruit large bande ne dépend pas des pédales. Le son est diffusé à 48 kHz par un casque Beyerdynamic DT 990 Pro avec un gain fixe, étalonné une fois avec une tête artificielle."
      ] },
    { title: "Ce qui a été réalisé sur le simulateur",
      paragraphs: [
        "Les mêmes 25 conducteurs ont réalisé trois expériences sur le simulateur : le maintien de 40 et de 100 km/h sur une route droite, avec le compteur de vitesse visible ou masqué ; une conduite de référence sur un parcours urbain avec limitations de vitesse et feux rouges, puis une conduite en suivi de véhicule ; et une conduite libre en ville, dix courses de taxi dans une ville avec circulation et piétons, avec une vitesse limitée à 30 km/h."
      ] }
  ],

  references: []
};
