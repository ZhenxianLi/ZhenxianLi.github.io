window.DETAILS = window.DETAILS || {};
window.DETAILS.spatial = {
  basis: "published",
  lead: "A method that splits the noise recorded in a vehicle cabin into the orders of each drive unit and the rest, and keeps the direction of every part. It was tested with a spherical microphone array in an anechoic chamber.",

  card: [
    { label: "Question", text: "Can cabin noise be split into the orders of each drive unit and the rest, with each part keeping the direction it comes from?" },
    { label: "Method", text: "A 19-microphone sphere is converted to third-order Ambisonics (16 channels). Order tracking, driven by the shaft speed, runs on every channel; the residual is the rest." },
    { label: "Result", text: "In an anechoic test the separated order matched the recorded order with r = 0.975, and both parts kept their directions to within 4°." }
  ],

  facts: [
    { value: "19", label: "microphones on the spherical array" },
    { value: "3rd order, 16 channels", label: "Ambisonics" },
    { value: "≤ 4°", label: "direction error in the anechoic test (0° order, 4° residual)" },
    { value: "r = 0.975", label: "separated order against recorded order, anechoic test" }
  ],

  sections: [
    { title: "Question",
      paragraphs: [
        "Cabin noise is usually split into powertrain, road and wind noise. In an electric car the tones of the drive units, called orders because their frequencies are fixed multiples of a shaft speed, are no longer masked by combustion noise. An engineer then wants each order on its own, and to know where it comes from. A binaural dummy head gives two channels and only lateral cues. A spherical microphone array records the whole sphere and can be steered after the measurement."
      ] },
    { title: "Method",
      paragraphs: [
        "A spherical array (Zylia ZM-1) records the sound field. Its signals are encoded into third-order Ambisonics: 16 spherical-harmonic channels (ACN ordering, SN3D normalisation). The speed of each shaft gives its phase. For each order, a slowly varying amplitude is estimated in windows of 80 ms with 75 % overlap, and the order signal is rebuilt from it. The residual is the recording minus the orders; it holds the road, wind and other broadband noise.",
        "This order tracking runs on every channel with the same shaft phase, so the orders and the residual are themselves Ambisonics signals. A map of energy over all directions, on a 2° grid, then shows where each part comes from. Two orders closer than 1/80 ms = 12.5 Hz fall into the same estimate on every channel. For that case the paper adds a beamformer (LCMV) that places nulls on the other motor and on the background before the tracking, and tests it on simulated two-motor scenes."
      ],
      figures: [
        { src: "img/studies/spatial/schematic.png", w: 538, h: 134,
          alt: "Diagram: a sphere with 19 microphones, the 16 Ambisonics channels, order tracking on every channel driven by the rpm, and two outputs, the orders of the drive units and the residual of road and wind noise, each with a direction.",
          caption: "The method. The arrows on the two circles stand for the direction kept by each part; they are symbols, not measured directions." }
      ] },
    { title: "Validation in an anechoic chamber",
      paragraphs: [
        "Two loudspeakers in an anechoic chamber played a synthetic combustion-like order signal (orders 1, 2, 4, 6 and 8, engine speed rising from 900 to 3000 rpm) and an independent band-limited noise. The array recorded at 48 kHz three 10-second segments: noise only, orders only, and both together. The separation of the mixture was compared with the segments recorded alone.",
        "The separated order matched the recorded order with an energy-weighted correlation of 0.975; the residual matched the recorded noise with 0.88. The recorded order and noise came from directions 90° apart: azimuth −49° at elevation +3°, and azimuth +39° at elevation −19°. The separated parts reproduced these directions to within 0° and 4° on the 2° grid, with map correlations of 1.00 and 0.99."
      ],
      figures: [
        { src: "img/studies/spatial/doa_anechoic.png", w: 268, h: 147,
          alt: "Two direction maps, azimuth from −180° to 180°, for the separated orders and the residual. Each has one bright region; a red cross and a dark circle sit at its centre, at about −49° for the orders and about +39° for the residual.",
          caption: "Energy over direction of the separated orders and of the residual in the anechoic test, normalised to the peak (yellow highest). The red cross marks the peak of the map recorded with that source alone, the circle the peak of the separated part. White dashed lines are level contours." }
      ] },
    { title: "Limits",
      paragraphs: [
        "The method was tested in an anechoic chamber and in simulated scenes built with room responses measured in a strongly damped room. A car cabin adds reflections, sound radiated by panels and diffuse road noise. The paper argues that the order tracking still holds there, and that the nulls of the beamformer lose depth as the direct sound of the other motor weakens against its reflections. Steering assumes point sources; a drive unit radiates over a region. With an array of about 5 cm radius, full third-order resolution covers about 0.8 to 3 kHz; inverter sidebands near 10 kHz lie above the aliasing limit."
      ] },
    { title: "Status",
      paragraphs: [
        "The method, the simulated two-motor scenes and the anechoic test are published in the Forum Acusticum 2026 paper below. The paper contains no measurement in a car."
      ] }
  ],

  references: [
    { text: "Z. Li (2026). Order-Based Spatial Decomposition in Higher-Order Ambisonics for Vehicle Interior Noise Analysis. Forum Acusticum 2026, Graz.",
      link: "https://www.researchgate.net/publication/414380572_ORDER-BASED_SPATIAL_DECOMPOSITION_IN_HIGHER-ORDER_AMBISONICS_FOR_VEHICLE_INTERIOR_NOISE_ANALYSIS" }
  ]
};
