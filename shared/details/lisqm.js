window.DETAILS = window.DETAILS || {};
window.DETAILS.lisqm = {
  basis: "tool",
  lead: "LISQM is a list of open-source implementations of psychoacoustic and sound quality metrics, such as loudness, sharpness, roughness and tonality. It is a public website that I develop and maintain.",

  card: [
    { label: "Use", text: "Find an open-source implementation of a psychoacoustic metric that follows a given standard and runs in your language, with the validation it reports." },
    { label: "Content", text: "22 metrics, 43 projects and 56 standards and papers, as of 2 December 2026. Each implementation is listed under the edition of the standard or model it follows." },
    { label: "Status", text: "Public website, version 0.5.18. Data and text under CC BY 4.0, code under MIT. Corrections through GitHub issues or pull requests." }
  ],

  facts: [
    { value: "22", label: "metrics, as of 2 December 2026" },
    { value: "43", label: "projects, as of 2 December 2026" },
    { value: "56", label: "standards and papers, as of 2 December 2026" },
    { value: "0.5.18", label: "version of the site on 2 December 2026" }
  ],

  sections: [
    { title: "What it is",
      paragraphs: [
        "LISQM helps a researcher or engineer find an open-source method to calculate psychoacoustic metrics, one that can be trusted and that fits the coding environment, whether Python, MATLAB, C/C++, Rust, Julia or another language. The metrics cover loudness, sharpness, roughness, fluctuation strength, tonality, impulsiveness, psychoacoustic annoyance and related quantities such as equal-loudness contours."
      ],
      figures: [
        { src: "img/studies/lisqm/header.png", w: 185, h: 48,
          alt: "The LISQM logo: a white ear with three rising bars on a green square, next to the word LISQM.",
          caption: "The mark of the site." }
      ] },
    { title: "What an entry contains",
      paragraphs: [
        "Each implementation is listed under the edition of the standard or model paper it follows, for example ISO 532-1:2017 or the editions of ECMA-418-2, with the validation it reports, so that a reader can judge whether its results are credible. Each project is marked with its languages and a status: widely used, established, newly released, developing or legacy. A page per metric gives the function names and the validation."
      ] },
    { title: "How the list is organised and kept up to date",
      paragraphs: [
        "The home page places each standard edition or model paper in the column of the year it appeared, with the projects that implement it below. A section lists the gaps: metrics whose current edition has no open-source implementation, or only newly released ones. The facts come from each project's documentation and package metadata and are checked by hand. Each version is listed with its date under Recent updates."
      ] },
    { title: "How to use and contribute",
      paragraphs: [
        "Besides the web pages, the site offers its data as JSON, the home page as Markdown, and an Atom feed. Data and text are under CC BY 4.0, the code under the MIT licence. If an implementation is missing or a fact is wrong, readers can open an issue or send a pull request on GitHub, or leave a message on the site."
      ] }
  ],

  references: [
    { text: "Z. Li. LISQM: A List of Open-Source Implementations of Psychoacoustic and Sound Quality Metrics. Version 0.5.18, data as of 2 December 2026.",
      link: "https://zhenxianli.github.io/LISQM/", label: "Open the site" }
  ]
};
