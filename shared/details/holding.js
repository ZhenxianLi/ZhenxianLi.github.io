window.DETAILS = window.DETAILS || {};
window.DETAILS.holding = {
  basis: "unpublished",
  lead: "Can a driver hold a speed by ear? Twenty-five drivers in a driving simulator held 40 and 100 km/h for two minutes at a time, with the speedometer visible or hidden, under four cabin sound conditions.",

  card: [
    { label: "Question", text: "How steadily can drivers hold a speed without a speedometer, and how much does the cabin sound help?" },
    { label: "Method", text: "25 drivers held 40 and 100 km/h for 120 s on a straight simulated road, speedometer visible or hidden, with no sound, background only, EV sound or ICEV sound." },
    { label: "Result", text: "Speedometer hidden: against no sound, speed variability fell by 62 % with EV sound, 52 % with ICEV sound and 42 % with background only (driven in a later session)." }
  ],

  facts: [
    { value: "25", label: "drivers" },
    { value: "−62 %", label: "speed variability with EV sound against no sound, speedometer hidden" },
    { value: "−52 %", label: "speed variability with ICEV sound against no sound, speedometer hidden" },
    { value: "+10 km/h", label: "mean excess at 100 km/h with no sound, not noticed by the drivers" },
    { value: "SD ≈ 1.8 × JND", label: "held-speed variability against the noticeable speed change of the other study" }
  ],

  sections: [
    { title: "Task",
      paragraphs: [
        "The task follows Merat & Jamson (2011). On a straight road without traffic, the driver accelerated from standstill to 40 km/h and pressed a button on the steering wheel when he or she judged the speed reached. From that moment the speed was to be held for 120 s. The same followed at 100 km/h and, after slowing down, at 40 km/h again. A run thus gave three holds.",
        "Each sound condition was a block of two runs: the first with the speedometer visible, the second with it hidden. The vehicle model was the same in every condition. The measures are the standard deviation (SD) of the speed within each 120-s hold and the bias, the mean speed minus the target."
      ],
      figures: [
        { src: "img/studies/holding/task.png", w: 794, h: 171,
          alt: "Speed against time: from 0 up to 40 km/h, a hold of 120 s, up to 100 km/h, a hold of 120 s, down to 40 km/h, a hold of 120 s, then stop. Blue triangles mark the press 'arrived at the speed' at the start of each hold. On the right, a speedometer dial labelled visible, or a dark disc with a question mark labelled hidden. Below: 25 drivers, straight road, after Merat & Jamson 2011, four sound conditions.",
          caption: "The task, drawn schematically: three holds of 120 s at 40, 100 and 40 km/h, each starting when the driver pressed the button. Each sound condition was driven with the speedometer visible and with it hidden." }
      ] },
    { title: "Sound conditions",
      paragraphs: [
        "The drivers heard no sound, background only, EV sound or ICEV sound over headphones. The sounds are sound models of an electric and a combustion-engine car, synthesised in real time, not recordings of one particular car. Background only is the road and wind noise of the electric car without its motor tones, which is close to a quiet electric car. EV sound adds audible motor tones.",
        "No sound, EV sound and ICEV sound were driven in one session. Background only was added later: 23 drivers drove it 10 to 98 days after their main session, and its comparisons are therefore confounded with session."
      ] },
    { title: "Sound makes a held speed steadier",
      paragraphs: [
        "With the speedometer hidden and no sound, the SD of the held speed was 6.4 km/h (geometric mean over drivers of the three holds). Against no sound it fell by 42 % with background only (ratio 0.58, 95 % CI [0.51, 0.66], 25 of 25 drivers), by 62 % with EV sound (ratio 0.38, [0.31, 0.46], 25 of 25 drivers) and by 52 % with ICEV sound (ratio 0.48, [0.41, 0.57], 24 of 25 drivers). The EV and ICEV reductions are significant after Holm correction.",
        "With the speedometer visible the SD was only 0.9 to 1.4 km/h. EV sound still lowered it, by 25 % (corrected p = .043); with ICEV sound it was 23 % lower, which is not significant after correction (p = .006, corrected p = .062)."
      ],
      figures: [
        { src: "img/studies/holding/benefits.png", w: 794, h: 61,
          alt: "Speed variability (SD) against no sound, speedometer hidden: −42 % background only, −62 % EV sound, −52 % ICEV sound.",
          caption: "Change of the SD of the held speed against no sound, speedometer hidden, n = 25. Paired ratios of the three-hold summary (mean of ln SD over the three holds), back-transformed. Background only was driven in a later session." }
      ] },
    { title: "Where the held speed drifts",
      paragraphs: [
        "At 40 km/h all four conditions drove too fast, by 4 to 18 % of the target on average, and the sound conditions did not differ significantly. At 100 km/h the drivers without sound settled about 10 km/h above the target (+9.9 km/h, 95 % CI [0.1, 19.8]), while with the three sounds they were 2.5 to 6.8 km/h below it.",
        "The drivers did not notice the excess. Asked afterwards whether they had driven slower or faster than the target (−3 to +3), they answered close to zero in every condition (0.05 without sound)."
      ],
      figures: [
        { src: "img/studies/holding/drift.png", w: 794, h: 364,
          alt: "Two panels, holds at 40 km/h and hold at 100 km/h: speed minus target in % of the target against time in the hold, 0 to 120 s, for no sound, background only, EV sound and ICEV sound. At 40 km/h all curves lie above the target, no sound highest early in the hold. At 100 km/h no sound lies about 10 % above the target and the three sounds lie a few % below it.",
          caption: "Mean over the 25 drivers of speed minus target, in % of the target, speedometer hidden; 0.5-s bins smoothed with a 2-s moving mean. At 40 km/h the two holds are averaged. Background only was driven in a later session." }
      ] },
    { title: "Heart rate",
      paragraphs: [
        "Heart rate was recorded with a chest strap. While the drivers held a speed, no difference between two sounds was significant. The condition means lay between 75.2 and 76.7 beats per minute. The largest difference between two sounds of the same session was +1.4 beats per minute (ICEV sound against no sound with the speedometer visible; 95 % CI −0.1 to 3.0, n = 23); with the speedometer hidden the same comparison gave +0.4 (−0.9 to 1.7). Expressed as change from the rest before the run, heart rate did not differ either; for that comparison only 8 to 16 drivers had a rest long enough to be used."
      ] },
    { title: "Holding against perceiving a speed",
      paragraphs: [
        "The last figure sets the held-speed SD of this study against the JND of the study on noticing a change of speed, both in % of the speed. Each point is a mean for one sound condition and speed: the geometric mean SD with the speedometer hidden, and the trimmed mean JND of that study. Background only has no JND and is not shown. A least-squares line through the origin gives SD ≈ 1.8 × JND.",
        "The two studies had different people: only three of the 25 drivers were among the 30 viewers, so the figure compares groups. The shared trend is sound against no sound. The two vehicle sounds rank differently in the two tasks: ICEV sound gave the lower JND at 100 km/h, while EV sound gave the steadier speed at 40 km/h (first hold, SD ratio ICEV/EV 1.55, p = .008, not significant after correction)."
      ],
      figures: [
        { src: "img/studies/holding/link.png", w: 390, h: 424,
          alt: "Scatter plot: SD of the held speed in % of the target against JND in % of the speed, for no sound, EV sound and ICEV sound at 40 km/h (circles) and 100 km/h (squares). No sound lies at the upper right, the vehicle sounds lower left. A straight line through the origin is labelled fit through origin: SD ≈ 1.8 × JND.",
          caption: "Six condition means. y: geometric mean SD of the held speed over 25 drivers, speedometer hidden. x: JND as the mean of staircase reversals, trimmed means of the JND study (n = 15 at 40 km/h, 26 at 100 km/h). Line: least-squares fit through the origin. Different people in the two studies." }
      ] },
    { title: "Limits",
      paragraphs: [
        "The hidden-speedometer run always followed the visible run, so the two speedometer conditions differ also by practice; sounds are compared within one speedometer condition. The drivers knew which sound they heard. The JND study used separate, quieter renderings of the sounds, and its viewers compared clips a few seconds apart."
      ] }
  ],

  references: [
    { text: "Journal article in preparation.", link: "" },
    { text: "N. Merat, H. Jamson (2011). A driving simulator study to examine the role of vehicle acoustics on drivers' speed perception. In Proceedings of the Sixth International Driving Symposium on Human Factors in Driver Assessment, Training and Vehicle Design (pp. 226–232). University of Iowa.",
      link: "https://doi.org/10.17077/drivingassessment.1401" }
  ]
};
