window.SITE = {
  person: {
    name: "Zhenxian Li",
    role: "PhD candidate in psychoacoustics, acoustics & audio",
    affiliation: "Laboratoire Vibrations Acoustique (LVA), INSA Lyon, France",
    bio: "I study how the interior sound of electric vehicles affects the way drivers perceive and control their speed. My PhD is part of GAP_NOISE, a Marie Skłodowska-Curie doctoral network.",
    network: { name: "GAP_NOISE", href: "https://gapnoise.eu" },
    photo: "img/photo.jpg",
    email: "zhenxian.li@insa-lyon.fr",
    address: "Laboratoire Vibrations Acoustique (LVA), INSA Lyon, 69621 Villeurbanne, France",
    links: [
      { label: "Email", href: "mailto:zhenxian.li@insa-lyon.fr" },
      { label: "ORCID", href: "https://orcid.org/0009-0000-1052-3399" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/zhenxian-li-acoustics" },
      { label: "GitHub", href: "https://github.com/ZhenxianLi" },
      { label: "LISQM", href: "https://zhenxianli.github.io/LISQM/" }
    ]
  },

  research: {
    eyebrow: "PhD research",
    question: "How does the sound of electric vehicles affect the driver?",
    intro: "A car's speed and load set the sound in its cabin. The driver hears this sound and works the pedals, and the speed changes again. Each study looks at one step of this loop.",
    note: "A driving simulator closes the loop in the lab.",
    hintHover: "Hover over a step or a study to read more. Click a study to open its page.",
    hintTouch: "Tap a step or a study to read more. Tap a study again to open its page."
  },

  stages: [
    { id: "vehicle", n: 1, label: "Vehicle", note: "speed, load, powertrain",
      text: "The speed, the load and the powertrain, electric or combustion, determine the sound a car makes." },
    { id: "sound", n: 2, label: "Cabin sound", note: "tones, road and wind noise",
      text: "Inside the cabin, motor or engine tones mix with road and wind noise." },
    { id: "perception", n: 3, label: "Perception", note: "what the driver hears",
      text: "The driver hears this sound and uses it to judge the car and its speed." },
    { id: "action", n: 4, label: "Action", note: "pedals and steering",
      text: "The driver works the pedals and the steering wheel, and the state of the vehicle changes." }
  ],

  status: { paper: "Paper", web: "Website", progress: "In progress" },
  cta: { paper: "Read the paper", web: "Visit the site", pending: "Link to follow" },

  studies: [
    { id: "dyno", stage: "vehicle", ring: 0, kind: "Measurement",
      title: "Recording four cars on a dyno", short: "Dyno recordings",
      summary: "Four cars, two of them electric, were recorded on a semi-anechoic dyno with three microphone systems at the same time, from full-throttle run-ups to free driving.",
      status: "progress" },
    { id: "simulator", stage: "vehicle", ring: 1, kind: "Tool",
      title: "A driving simulator for sound studies", short: "Driving simulator",
      summary: "Built for this thesis: CARLA visuals, an Amesim vehicle model, cabin sound synthesised in real time, and logging of driving, heart rate and skin conductance.",
      status: "progress" },
    { id: "spatial", stage: "sound", ring: 2, kind: "Method",
      title: "Spatial decomposition of cabin noise", short: "Spatial decomposition",
      summary: "Order tracking on a 19-microphone Ambisonics sphere splits cabin noise into the orders of the drive units and the road and wind noise, each with its direction.",
      status: "paper", venue: "Forum Acusticum 2026", link: "https://www.researchgate.net/publication/414380572_ORDER-BASED_SPATIAL_DECOMPOSITION_IN_HIGHER-ORDER_AMBISONICS_FOR_VEHICLE_INTERIOR_NOISE_ANALYSIS" },
    { id: "soundq", stage: "sound", ring: 3, kind: "Analysis",
      title: "Cabin sound of 17 EVs and 19 ICEVs", short: "EV and ICEV sound",
      summary: "Loudness and tonal content in the cabins of 17 electric and 19 combustion-engine cars, compared at the same speed. The analysis is being revised for the thesis.",
      status: "progress" },
    { id: "lisqm", stage: "sound", ring: 4, kind: "Resource",
      title: "LISQM", short: "LISQM",
      summary: "A list of open-source implementations of psychoacoustic and sound quality metrics.",
      status: "web", venue: "zhenxianli.github.io/LISQM", link: "https://zhenxianli.github.io/LISQM/" },
    { id: "tonality", stage: "perception", ring: 5, kind: "Listening tests",
      title: "Tonality metrics against listeners", short: "Tonality metrics",
      summary: "Two listening tests check how well tonality metrics predict the tonality that listeners hear in electric, hybrid and combustion cars.",
      status: "paper", venue: "Forum Acusticum 2026", link: "https://www.researchgate.net/publication/414382635_EVALUATION_OF_PSYCHOACOUSTIC_TONALITY_MODELS_FOR_CABIN_NOISE_ACROSS_VEHICLE_POWERTRAINS", note: "Journal article in preparation" },
    { id: "jnd", stage: "perception", ring: 6, kind: "Experiment",
      title: "Noticing a change of speed", short: "Speed change",
      summary: "At 100 km/h, viewers noticed a speed change of 1.9 km/h with combustion-engine sound, 3.5 km/h with EV sound and 5.2 km/h without sound.",
      status: "paper", venue: "SAE Technical Paper 2026-01-0671", link: "https://doi.org/10.4271/2026-01-0671" },
    { id: "holding", stage: "action", ring: 7, kind: "Experiment",
      title: "Holding a speed without a speedometer", short: "Holding a speed",
      summary: "Twenty-five drivers held 40 and 100 km/h with the speedometer visible or hidden, with no sound, with road and wind noise only, with EV sound or with combustion-engine sound.",
      status: "progress", note: "Journal article in preparation" },
    { id: "driving", stage: "action", ring: 8, kind: "Experiment",
      title: "Driving in town with different cabin sounds", short: "Driving in town",
      summary: "The same drivers drove through a simulated town in a quiet EV, an EV with audible motor tones and a combustion car. What they said is compared with how they drove.",
      status: "progress", note: "Journal article in preparation" }
  ],

  publications: [
    { year: 2026, study: "jnd",
      title: "The Influence of Interior Noise on Just-Noticeable Speed Differences in Conventional and Electric Vehicles",
      authors: "Z. Li, E. Parizet, C. Colangeli",
      venue: "SAE Technical Paper 2026-01-0671, 14th International Styrian Noise, Vibration & Harshness Congress",
      link: "https://doi.org/10.4271/2026-01-0671" },
    { year: 2026, study: "tonality",
      title: "Evaluation of Psychoacoustic Tonality Models for Cabin Noise Across Vehicle Powertrains",
      authors: "Z. Li, E. Parizet", venue: "Forum Acusticum 2026, Graz", link: "https://www.researchgate.net/publication/414382635_EVALUATION_OF_PSYCHOACOUSTIC_TONALITY_MODELS_FOR_CABIN_NOISE_ACROSS_VEHICLE_POWERTRAINS" },
    { year: 2026, study: "spatial",
      title: "Order-Based Spatial Decomposition in Higher-Order Ambisonics for Vehicle Interior Noise Analysis",
      authors: "Z. Li", venue: "Forum Acusticum 2026, Graz", link: "https://www.researchgate.net/publication/414380572_ORDER-BASED_SPATIAL_DECOMPOSITION_IN_HIGHER-ORDER_AMBISONICS_FOR_VEHICLE_INTERIOR_NOISE_ANALYSIS" }
  ],
  inPreparation: [
    "Tonality metrics and listening tests with electric, hybrid and combustion-engine cabin sound (journal article)",
    "Speed perception and speed control with electric- and combustion-vehicle sound, four experiments (journal article)"
  ],

  funding: "This project has received funding from the European Commission Horizon Europe Programme under Grant Agreement No. 101073014.",
  copyright: "© 2026 Zhenxian Li"
};
