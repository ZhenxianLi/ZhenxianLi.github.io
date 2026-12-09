window.DETAILS = window.DETAILS || {};
window.DETAILS.soundq = {
  basis: "unpublished",
  lead: "How does the cabin sound of electric cars differ from that of combustion-engine cars? The data are road recordings of 17 electric and 19 combustion-engine production cars; 17 and 12 of them are compared over the speed range.",

  card: [
    { label: "Question", text: "How does the cabin sound of electric cars (EV) differ from that of combustion-engine cars (ICEV) at the same speed?" },
    { label: "Data", text: "Road recordings of 36 production cars, 17 EV and 19 ICEV, with an artificial head on the passenger seat. Loudness by the ECMA-418-2 hearing model." },
    { label: "Status", text: "At equal speed and full throttle the EV cabins had 50 to 66 % of the loudness of the ICEV cabins. The analysis of tonal content is being revised." }
  ],

  facts: [
    { value: "36", label: "production cars recorded on the road" },
    { value: "17 and 19", label: "electric and combustion-engine cars" },
    { value: "20–100 km/h", label: "speed range of the comparison" },
    { value: "50–66 %", label: "loudness of the EV cabins relative to the ICEV cabins, equal speed, full throttle" }
  ],

  sections: [
    { title: "Question",
      paragraphs: [
        "Drivers of combustion-engine cars hear engine orders that rise with speed. Electric cars have no combustion engine. The study describes how the cabin sound of production electric cars differs from that of combustion-engine cars, in level and in tonal content, over the speed range."
      ] },
    { title: "Data",
      paragraphs: [
        "The data set holds road recordings of 36 production cars: 17 electric and 19 combustion-engine cars. An artificial head on the passenger seat recorded the sound. The combustion-engine cars were recorded in 2013 to 2015 and the electric cars from 2018 on. The two classes also differ in vehicle class and tyres.",
        "Four more cars were measured on a chassis dynamometer. They are not part of the comparison on this page."
      ] },
    { title: "Method",
      paragraphs: [
        "Loudness was computed with the hearing model of ECMA-418-2. For each car, the loudness of a full-throttle run-up was averaged in 2 km/h speed bins, which gives one curve per car. Repeated runs of a car were combined, so each car counts once.",
        "Across the cars of a class, the median of these curves and the middle 50 % of the cars describe the class. Six of the combustion-engine cars had no speed signal and the full-throttle recording of a seventh was clipped, so the comparison against speed uses 17 electric and 12 combustion-engine cars. The statistics are descriptive."
      ] },
    { title: "Result: loudness",
      paragraphs: [
        "At the same speed and full throttle, the median electric car had 50 to 66 % of the loudness of the median combustion-engine car, in 20 km/h bands from 20 to 100 km/h. The loudness of the electric cars rose steadily with speed.",
        "The two classes were recorded years apart and differ in more than the powertrain, so the difference cannot be attributed to the powertrain alone."
      ],
      figures: [
        { src: "img/studies/soundq/loudness.png", w: 404, h: 262,
          alt: "Loudness in sone against vehicle speed from 20 to 100 km/h at full throttle: the curve of the combustion-engine cars lies above the curve of the electric cars at every speed.",
          caption: "Loudness of full-throttle run-ups against speed. Lines: median of 17 electric and 12 combustion-engine cars; bands: the middle 50 % of the cars." }
      ] },
    { title: "Tonal content: being revised",
      paragraphs: [
        "On the road, the electric cars also had less tonal content than the combustion-engine cars, and at full throttle a larger part of it lay above 1 kHz. The analysis of tonal content is being redone for the thesis with a different measure, the tonal loudness of the same hearing model, so no numbers are shown here. This page will be updated when that analysis is finished."
      ] }
  ],

  references: []
};
