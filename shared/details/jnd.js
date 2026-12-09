window.DETAILS = window.DETAILS || {};
window.DETAILS.jnd = {
  basis: "published",
  lead: "How small a change of speed can a person notice, and does the sound in the cabin change it? Thirty viewers compared pairs of driving clips with no sound, with EV sound and with ICEV sound.",

  card: [
    { label: "Question", text: "How small a change of speed can a person notice, and does cabin sound make it smaller?" },
    { label: "Method", text: "30 viewers compared pairs of highway clips of about 7 s at 40 and 100 km/h and chose the faster one. An adaptive staircase found the just-noticeable difference (JND)." },
    { label: "Result", text: "Without sound the JND was about twice as large. At 100 km/h it was 1.9 km/h with ICEV sound, 3.5 with EV sound, 5.2 without sound (outliers trimmed)." }
  ],

  facts: [
    { value: "30", label: "viewers" },
    { value: "40 and 100 km/h", label: "reference speeds" },
    { value: "×2.2 and ×1.9", label: "JND without sound against with sound, at 40 and at 100 km/h" },
    { value: "1.9 km/h", label: "JND at 100 km/h with ICEV sound (outliers trimmed)" }
  ],

  sections: [
    { title: "Question",
      paragraphs: [
        "A driver judges speed from what is seen, felt and heard. In a combustion-engine car the engine orders rise with speed; in an electric car the cabin sound is quieter and has fewer such tones. The study measures the smallest difference in speed that a person can notice, the just-noticeable difference (JND), with three cabin sound conditions: no sound, EV sound and ICEV sound."
      ] },
    { title: "Method",
      paragraphs: [
        "On each trial the viewer watched two first-person clips of a straight highway, each about 7 s long, one at the reference speed and one faster by Δv, and answered which was faster. The order of the two clips was counterbalanced. Each clip started from a different point of the road, so that the scenery did not give the answer. Thirty viewers took part; they watched and did not drive.",
        "Δv followed a 2-down/1-up adaptive staircase with PEST step sizes: it became smaller after two correct answers in a row and larger after an error. The JND of a staircase is the mean of its last six reversals, after removal of an outlying reversal. The reference speeds were 40 and 100 km/h. Both vehicle sounds were sound models with the same tyre and wind noise; the ICEV sound was about 7 dB(A) louder."
      ],
      figures: [
        { src: "img/studies/jnd/method.png", w: 794, h: 180,
          alt: "Two highway clips of about 7 s at speeds v and v plus delta v, with v equal to 40 or 100 km/h, the question which clip was faster, and an adaptive staircase whose line marks the JND. Below, the three sound conditions: no sound, EV sound, ICEV sound.",
          caption: "The task. Two clips, one question, and a staircase that converges on the smallest difference noticed (JND). The listening-test sounds are separate renderings, not the sounds of the driving simulator used in the later studies." }
      ] },
    { title: "Results",
      paragraphs: [
        "At 40 km/h the mean JND was 2.72 km/h without sound, 1.19 km/h with EV sound and 1.24 km/h with ICEV sound. At 100 km/h it was 5.15, 3.48 and 1.93 km/h. Without sound the JND was 2.2 times (40 km/h) and 1.9 times (100 km/h) the mean of the two sound conditions. A repeated-measures ANOVA found an effect of sound at each speed (40 km/h: F(2, 28) = 8.96, p = .006; 100 km/h: F(2, 50) = 10.07, p = .0007). At 40 km/h the two vehicle sounds did not differ.",
        "These are means after trimming. At 40 km/h, ten viewers had one staircase that did not settle at a stable level (nine without sound, one with EV sound); all their 40 km/h data were removed. Then JNDs more than 1.5 interquartile ranges outside the quartiles were treated as outliers. This leaves 15 viewers at 40 km/h and 26 at 100 km/h.",
        "In this trimmed sample the JND at 100 km/h was lower with ICEV sound than with EV sound (paired t-test, p = .016; .048 after Bonferroni correction). With all 30 viewers the same comparison gives p = .18, so this difference depends on the trimming."
      ],
      figures: [
        { src: "img/studies/jnd/jnd.png", w: 480, h: 300,
          alt: "JND in km/h for no sound, EV sound and ICEV sound at 40 and at 100 km/h. Each viewer is a dot, grey lines join the same viewer across conditions, a half violin shows the distribution, and a black diamond with bars shows the mean. Means: 2.72, 1.19, 1.24 at 40 km/h; 5.15, 3.48, 1.93 at 100 km/h. A bracket between EV and ICEV sound at 100 km/h reads p = .016 (trimmed).",
          caption: "JND per viewer after trimming (n = 15 at 40 km/h, 26 at 100 km/h). Diamonds: means with 95 % confidence intervals. p: paired t-test, ICEV sound against EV sound at 100 km/h, trimmed sample; with all 30 viewers p = .18." }
      ] },
    { title: "A possible cue: pitch",
      paragraphs: [
        "The paper compared loudness, sharpness, roughness and fluctuation strength at the reference speed and at the speed one JND higher. They change too little, or not steadily, to explain why ICEV sound gave the lower JND at 100 km/h.",
        "The ICEV sound has a clear tone, the second engine order, at 142 Hz at 100 km/h. Its frequency rises by 1.42 Hz per km/h, so a change of 1.93 km/h, the JND with ICEV sound, moves it by about 2.7 Hz, or 1.9 %. The EV sound has no tone in this frequency band. The paper proposes this pitch as the cue; the experiment did not test it directly."
      ],
      figures: [
        { src: "img/studies/jnd/tone.png", w: 300, h: 300,
          alt: "Spectra between about 126 and 173 Hz. The ICEV sound at 100 km/h has a peak near 142 Hz; at 104 km/h the peak lies near 148 Hz. The EV sound has no peak in this band. Label: plus 1.42 Hz per km/h.",
          caption: "Spectra of the stimuli: ICEV sound at 100 and 104 km/h, EV sound at 100 km/h. Level in dB relative to the highest of the spectra. The tone frequency rises by 1.42 Hz per km/h." }
      ] },
    { title: "Limits",
      paragraphs: [
        "The viewers watched clips and did not drive, so the study measures perception, not the control of speed; the study on holding a speed takes that step. Most viewers were engineering students aged 20 to 25 who knew combustion-engine cars better than electric ones. The stimuli were separate renderings of the sound models of the driving simulator: their tones and levels differ from the simulator's (in the simulator the ICEV tone rises by 1.8 Hz per km/h)."
      ] }
  ],

  references: [
    { text: "Z. Li, E. Parizet, C. Colangeli (2026). The Influence of Interior Noise on Just-Noticeable Speed Differences in Conventional and Electric Vehicles. SAE Technical Paper 2026-01-0671, 14th International Styrian Noise, Vibration & Harshness Congress.",
      link: "https://doi.org/10.4271/2026-01-0671" },
    { text: "Experiment and analysis code (GitHub, MIT License).",
      link: "https://github.com/ZhenxianLi/Driving-Speed-JND", label: "Open the code" },
    { text: "Audio and video stimuli (Zenodo, CC BY 4.0).",
      link: "https://doi.org/10.5281/zenodo.20617493", label: "Open the stimuli" }
  ]
};
