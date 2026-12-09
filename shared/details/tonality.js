window.DETAILS = window.DETAILS || {};
window.DETAILS.tonality = {
  basis: "unpublished",
  lead: "Do tonality metrics agree with how tonal listeners find the cabin noise of electric, hybrid and combustion cars? Two listening tests compared three metrics with mean tonality ratings, first on original cabin recordings, then on controlled sounds made from them.",

  card: [
    { label: "Question", text: "Do tonality metrics agree with how tonal listeners find the cabin noise of electric, hybrid and combustion cars?" },
    { label: "Method", text: "33 listeners rated 112 original cabin recordings; 19 listeners rated 48 controlled sounds three times. Mean ratings were correlated with Aures tonality, Sottek tonality and Sottek tonal loudness." },
    { label: "Result", text: "On controlled sounds, r = 0.79 to 0.88. On original recordings, r = 0.55 to 0.73: the metrics explain 31 to 54 % of the rating variance (best possible r: 0.93)." }
  ],

  facts: [
    { value: "33 · 112", label: "Exp. 1: listeners · original recordings" },
    { value: "19 · 48 × 3", label: "Exp. 2: listeners · controlled sounds, each rated 3 times" },
    { value: "0.88", label: "highest r: Sottek tonal loudness, controlled sounds" },
    { value: "0.55", label: "lowest r: Sottek tonality, original recordings" },
    { value: "0.93 · 0.98", label: "best possible r in Exp. 1 · Exp. 2" }
  ],

  sections: [
    { title: "Question",
      paragraphs: [
        "Tonal components, such as the orders of an engine or an electric motor, make cabin noise sound tonal. Engineers measure this with tonality metrics. The study asks how closely three such metrics follow the tonality that listeners report, for the cabin noise of two electric cars (EV1, EV2), a hybrid (HEV) and a combustion-engine car (ICEV)."
      ] },
    { title: "Two listening experiments",
      paragraphs: [
        "The sounds come from cabin recordings of the four cars at full and part throttle, at the driver and the rear seat position. From them, 3-s excerpts were cut between 20 and 100 km/h (EV 20 to 100, HEV 30 to 100, ICEV 40 to 100 km/h).",
        "In Exp. 1, 33 listeners rated 112 of these excerpts as they were recorded (the original recordings), each once. In Exp. 2, 19 listeners rated 48 controlled sounds, each three times. A controlled sound keeps the time-averaged spectrum of an excerpt with random phases, adds steady narrowband tones at its spectral peaks, and is equalised in loudness to the others.",
        "Listeners rated tonality on a slider coded 0 to 100, with broadband noise as the anchor for 0 and a 1-kHz tone as the anchor for 100."
      ],
      figures: [
        { src: "img/studies/tonality/method.png", w: 1008, h: 180,
          alt: "Four cars EV1, EV2, HEV and ICEV; Exp. 1 with 33 listeners and 112 original recordings; two spectrograms before and after resynthesis and lines showing loudness equalised; Exp. 2 with 19 listeners and 48 sounds rated 3 times; a rating slider from 0 to 100.",
          caption: "The two experiments. The spectrograms show one EV1 excerpt before and after the resynthesis: a tone that drifts and breaks off in the recording becomes one steady line. The lines on the right show the loudness of the 48 excerpts before and after loudness equalisation, coloured by car." }
      ] },
    { title: "Three metrics",
      paragraphs: [
        "Aures tonality (T_A) is the tonality model of Aures. Sottek tonality (T_HMS) and Sottek tonal loudness (N_tonal) come from the Sottek hearing model of ECMA-418-2. Sottek tonality reports the value of the auditory band with the most tonality; tonal loudness sums the loudness of the tonal part over all bands. All three were computed with SQAT."
      ] },
    { title: "Results",
      paragraphs: [
        "Each metric was correlated with the mean rating of each sound. The best possible r is the square root of the reliability of the mean ratings: no metric can do better than the listeners agree with each other. It was 0.93 in Exp. 1 and 0.98 in Exp. 2.",
        "On the controlled sounds of Exp. 2, r was 0.87 for Aures tonality, 0.79 for Sottek tonality and 0.88 for Sottek tonal loudness. On the original recordings of Exp. 1, r was 0.67, 0.55 and 0.73. On recordings the metrics thus explain 31 to 54 % of the variance of the ratings. Two ICEV excerpts at full throttle and 60 km/h were far outliers for Sottek tonality and were left out of its fit and r (n = 110)."
      ],
      figures: [
        { src: "img/studies/tonality/scatter_exp1.png", w: 492, h: 370,
          alt: "Three scatter plots of mean rating against Aures tonality, Sottek tonality and Sottek tonal loudness for 112 original recordings, with r = 0.67, 0.55 and 0.73.",
          caption: "Exp. 1: mean rating of 33 listeners against each metric, one point per excerpt (112), coloured by car. Lines are least-squares linear fits. The two open markers are far outliers of Sottek tonality, left out of the fit and of r." },
        { src: "img/studies/tonality/scatter_exp2.png", w: 492, h: 370,
          alt: "Three scatter plots of mean rating against the same three metrics for 48 controlled sounds, with r = 0.87, 0.79 and 0.88.",
          caption: "Exp. 2: mean rating of 19 listeners (three ratings each) against each metric, one point per controlled sound (48), coloured by car, with least-squares linear fits. No sound was a far outlier. The axes are the same as in Exp. 1." },
        { src: "img/studies/tonality/scatter_legend.png", w: 1008, h: 27,
          alt: "Legend: light blue EV1, dark blue EV2, green HEV, orange ICEV, an open circle for far outliers, a dark line for the linear fit.",
          caption: "Legend of the two scatter figures. Far outliers lie below Q1 − 3 IQR or above Q3 + 3 IQR of a metric." }
      ] },
    { title: "Why the metrics do worse on recordings",
      paragraphs: [
        "An original excerpt holds about four tonal components on average, and the strongest one carries less than half of the tonal loudness. Sottek tonality reads only the auditory band with the most tonality. In the example below this band holds 10 % of the tonal loudness, and 90 % lies in other bands that the metric does not count. Over all excerpts of Exp. 1, the median share outside this band is also about 90 %.",
        "The error grows with the number of tones. Within each car, the residual of the fit of rating on Sottek tonality rises with the number of tonal components (r = 0.61, Exp. 1, all 33 listeners). For Sottek tonal loudness, which adds up all bands, the same relation is weak (r = 0.29)."
      ],
      figures: [
        { src: "img/studies/tonality/why.png", w: 1008, h: 224,
          alt: "Left, a bar chart of the share of tonal loudness per auditory band for one HEV excerpt at 90 km/h, with the largest band at 10 % marked. Right, two scatter plots of the fit residual against the number of tones minus the car mean, with r = 0.61 for Sottek tonality and r = 0.29 for Sottek tonal loudness.",
          caption: "Left: share of the time-averaged tonal loudness in each auditory band for one typical excerpt of Exp. 1 (HEV, full throttle, driver position, 90 km/h); the dark bar is the band that Sottek tonality reads. Right: Exp. 1, rating minus fitted value against the number of tonal components of an excerpt minus the mean of its car; car means removed from both, one point per excerpt, least-squares lines; open markers are far outliers, left out of r." }
      ] },
    { title: "Further points",
      paragraphs: [
        "Within each car, Sottek tonal loudness follows the ratings of the controlled sounds closely (r = 0.94 to 0.96, Exp. 2). Two standard measures of single-tone prominence were also computed: by the prominence ratio (PR) two of the 112 recordings have a prominent tone, by the tone-to-noise ratio (TNR) none."
      ] },
    { title: "Where the work stands",
      paragraphs: [
        "The experiments and the analysis are finished, and a journal article is in preparation; the numbers on this page come from its analysis, with 19 listeners in Exp. 2. The Forum Acusticum 2026 paper reported an earlier analysis of these tests, with different numbers."
      ] }
  ],

  references: [
    { text: "Z. Li, E. Parizet (2026). Evaluation of Psychoacoustic Tonality Models for Cabin Noise Across Vehicle Powertrains. Forum Acusticum 2026, Graz.",
      link: "https://www.researchgate.net/publication/414382635_EVALUATION_OF_PSYCHOACOUSTIC_TONALITY_MODELS_FOR_CABIN_NOISE_ACROSS_VEHICLE_POWERTRAINS" },
    { text: "Journal article in preparation.", link: "" }
  ]
};
