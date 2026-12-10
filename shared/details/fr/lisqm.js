window.DETAILS = window.DETAILS || {};
window.DETAILS.lisqm = {
  basis: "tool",
  lead: "LISQM est une liste d’implémentations open source d’indicateurs psychoacoustiques et de qualité sonore, tels que la sonie, l’acuité, la rugosité et la tonalité. C’est un site web public que je développe et que je maintiens.",

  card: [
    { label: "Usage", text: "Trouver une implémentation open source d’un indicateur psychoacoustique qui suit une norme donnée et s’exécute dans votre langage, avec la validation dont elle fait état." },
    { label: "Contenu", text: "22 indicateurs, 43 projets et 56 normes et articles, au 2 décembre 2026. Chaque implémentation est répertoriée sous l’édition de la norme ou du modèle qu’elle suit." },
    { label: "État", text: "Site web public, version 0.5.18. Données et texte sous licence CC BY 4.0, code sous licence MIT. Corrections par des issues ou des pull requests sur GitHub." }
  ],

  facts: [
    { value: "22", label: "indicateurs, au 2 décembre 2026" },
    { value: "43", label: "projets, au 2 décembre 2026" },
    { value: "56", label: "normes et articles, au 2 décembre 2026" },
    { value: "0.5.18", label: "version du site le 2 décembre 2026" }
  ],

  sections: [
    { title: "De quoi il s’agit",
      paragraphs: [
        "LISQM aide un chercheur ou un ingénieur à trouver une méthode open source pour calculer des indicateurs psychoacoustiques, une méthode digne de confiance et adaptée à son environnement de programmation, qu’il s’agisse de Python, MATLAB, C/C++, Rust, Julia ou d’un autre langage. Les indicateurs couvrent la sonie, l’acuité, la rugosité, la force de fluctuation, la tonalité, l’impulsivité, la gêne psychoacoustique et des grandeurs apparentées comme les courbes isosoniques."
      ],
      figures: [
        { src: "img/studies/lisqm/header.png", w: 185, h: 48,
          alt: "Le logo de LISQM : une oreille blanche avec trois barres de hauteur croissante sur un carré vert, à côté du mot LISQM.",
          caption: "Le logo du site." }
      ] },
    { title: "Ce que contient une entrée",
      paragraphs: [
        "Chaque implémentation est répertoriée sous l’édition de la norme ou la publication du modèle qu’elle suit, par exemple l’ISO 532-1:2017 ou les éditions de l’ECMA-418-2, avec la validation dont elle fait état, afin que le lecteur puisse juger si ses résultats sont crédibles. Pour chaque projet sont indiqués ses langages et un statut : largement utilisé, établi, récemment publié, en développement ou ancien. Une page par indicateur donne les noms des fonctions et la validation."
      ] },
    { title: "Comment la liste est organisée et tenue à jour",
      paragraphs: [
        "La page d’accueil place chaque édition de norme ou publication de modèle dans la colonne de son année de parution, avec en dessous les projets qui l’implémentent. Une section recense les lacunes : les indicateurs dont l’édition actuelle n’a aucune implémentation open source, ou seulement des implémentations récemment publiées. Les informations proviennent de la documentation et des métadonnées de paquet de chaque projet et sont vérifiées à la main. Chaque version est répertoriée avec sa date sous « Recent updates »."
      ] },
    { title: "Comment l’utiliser et y contribuer",
      paragraphs: [
        "Outre les pages web, le site propose ses données au format JSON, sa page d’accueil au format Markdown et un flux Atom. Les données et le texte sont sous licence CC BY 4.0, le code sous licence MIT. Si une implémentation manque ou si une information est erronée, les lecteurs peuvent ouvrir une issue ou envoyer une pull request sur GitHub, ou laisser un message sur le site."
      ] }
  ],

  references: [
    { text: "Z. Li. LISQM: A List of Open-Source Implementations of Psychoacoustic and Sound Quality Metrics. Version 0.5.18, data as of 2 December 2026.",
      link: "https://zhenxianli.github.io/LISQM/", label: "Visiter le site" }
  ]
};
