window.DETAILS = window.DETAILS || {};
window.DETAILS.driving = {
  basis: "unpublished",
  lead: "Twenty-five drivers drove through a simulated town with three cabin sounds. What they said about each aspect of their driving is set beside what they did.",

  card: [
    { label: "Question", text: "Does the cabin sound change how people drive in town, and do drivers' reports match their driving?" },
    { label: "Method", text: "25 drivers in a simulator, three sounds on the same car: a baseline drive, then an urban free drive of ten taxi rides at 30 km/h. Ratings after each sound." },
    { label: "Result", text: "Without motor tones drivers rated their sense of speed lower and more red-light launches reached 30 km/h (both corrected); they also exceeded 30 km/h more (outliers trimmed, uncorrected). Following and braking did not differ." }
  ],

  facts: [
    { value: "25", label: "drivers, each with all three sounds" },
    { value: "10", label: "taxi rides per sound in the urban free drive" },
    { value: "3.68 vs 5.16", label: "sense of speed (1 to 7), background only vs EV sound (Holm p = .039)" },
    { value: "13 of 25", label: "named background only as the sound with which they most often exceeded 30 km/h without noticing" }
  ],

  sections: [
    { title: "Question",
      paragraphs: [
        "Does it change driving in town whether an electric car's motor tones can be heard, and do drivers notice? Three sounds ran on one vehicle model. \"Background only\" is the road and wind noise of the electric car without motor tones, close to a quiet electric car; \"EV sound\" has audible motor tones; \"ICEV sound\" is a combustion-engine sound. Differences on this page are background only minus EV sound."
      ] },
    { title: "Drivers and drives",
      paragraphs: [
        "The 25 drivers of the speed-holding study drove one block per sound, in a balanced order, with the speedometer visible. In the baseline drive they followed a 5.0 km course with limits of 30 to 90 km/h, five red lights and no traffic, then followed a lead car over 3.4 km. The urban free drive was ten taxi rides through a city with traffic, pedestrians and a 30 km/h limit. After each block drivers rated statements from 1 to 7."
      ],
      figures: [
        { src: "img/studies/driving/drives.png", w: 502, h: 171,
          alt: "Two maps seen from above: the baseline drive, a loop course with numbered traffic lights; the urban free drive, a city block grid.",
          caption: "The two drives. Left: the baseline drive course. Right: the city of the urban free drive." }
      ] },
    { title: "Speed",
      paragraphs: [
        "Said: after the baseline drive drivers rated from 1 to 7 how much the sounds had changed each aspect of their driving. For \"Speed (keeping the target speed, speed in curves)\", 16 of 25 rated 5 to 7 (mean 4.76). In the urban free drive, \"Even while busy with the map and the traffic, I still had a fair sense of my speed\" was rated 3.68 with background only, 5.16 with EV sound and 5.32 with ICEV sound (difference −1.48, Holm-corrected p = .039).",
        "Did: the speeding amount per ride (exploratory), the time integral of speed above 30 km/h, was 27.8 km/h · s with background only against 16.2 with EV sound (ICEV sound 22.8); +11.6 [2.7, 20.4], 16 of 21 drivers higher, p = .013. All 25 drivers: top speed per ride was 1.77 km/h higher [0.69, 2.85] with background only (Holm p = .036)."
      ],
      figures: [
        { src: "img/studies/driving/said_1_speed.png", w: 428, h: 251,
          alt: "A row of 25 squares, 16 dark; the sense-of-speed statement; mean ratings 3.7 for background only, 5.2 for EV sound and 5.3 for ICEV sound.",
          caption: "Said. Squares: one per driver, rating at the end of the baseline drive; dark = 5 to 7 (sounds changed it), mid blue = 4, light = 1 to 3. Below: mean rating per sound in the urban free drive with its 95 % confidence interval, n = 25; differences between sounds tested with Wilcoxon tests." },
        { src: "img/studies/driving/did_1_speed.png", w: 428, h: 251,
          alt: "Speeding amount per ride in km/h · s for background only, EV sound and ICEV sound: one dot per driver, distributions and means joined by a line; the mean is highest with background only.",
          caption: "Did. Speeding amount per ride in the urban free drive: one dot per driver, distribution, mean (diamond) with 95 % confidence interval; outliers trimmed (n = 21), paired t-test p = .013, uncorrected. The line below the plot is the manuscript's result for all 25 drivers." }
      ] },
    { title: "Sense of acceleration",
      paragraphs: [
        "Said: 16 of 25 thought the sounds changed \"Pulling away and accelerating\" (mean 4.44). \"Each time I pulled away (from a stop or a red light), I could clearly feel how fast the car was accelerating\" was rated 4.04, 5.04 and 5.28 (−1.00, p = .009, uncorrected).",
        "Did: after a red light, 44.9 % of launches reached 30 km/h with background only against 32.1 % with EV sound (ICEV sound 39.1 %); +12.8 points [5.2, 20.4], higher for 20 drivers, lower for 3 and equal for 2; p = .002, Holm-corrected p = .042. All 25 drivers: speed 5 s after the start was 1.39 km/h higher (p = .018, uncorrected)."
      ],
      figures: [
        { src: "img/studies/driving/said_2_pulling_away.png", w: 428, h: 251,
          alt: "A row of 25 squares, 16 dark; the statement on feeling the acceleration; mean ratings 4.0 for background only, 5.0 for EV sound and 5.3 for ICEV sound.",
          caption: "Said. Squares as above; mean rating per sound in the urban free drive with 95 % confidence interval, n = 25. The statement is shown without its example in brackets." },
        { src: "img/studies/driving/did_2_pulling_away.png", w: 428, h: 251,
          alt: "Share of red-light launches reaching 30 km/h, in percent, per driver and sound; the mean is highest with background only and lowest with EV sound.",
          caption: "Did. Launches after a red light that reached 30 km/h: one dot per driver, mean with 95 % confidence interval; no outliers (n = 25), paired t-test p = .002, uncorrected. The line below the plot is the manuscript's result for all 25 drivers, uncorrected." }
      ] },
    { title: "Following distance",
      paragraphs: [
        "Said: 7 of 25 thought the sounds changed their following distance (mean 3.40). \"When following another car in traffic, the distance I kept felt safe\" was rated 4.56, 4.80 and 4.88 (−0.24, p = .20).",
        "Did: time headway behind other cars was 6.01, 5.80 and 5.68 s; +0.21 s [−0.32, 0.74], p = .42 (n = 23). No difference."
      ],
      figures: [
        { src: "img/studies/driving/said_3_following.png", w: 428, h: 251,
          alt: "A row of 25 squares, 7 dark; the statement on safe following distance; mean ratings close together for the three sounds.",
          caption: "Said. Squares as above; mean rating per sound in the urban free drive with 95 % confidence interval, n = 25." },
        { src: "img/studies/driving/did_3_following.png", w: 428, h: 251,
          alt: "Time headway in seconds per driver and sound; the three means lie close together.",
          caption: "Did. Time headway behind other cars: one dot per driver, mean with 95 % confidence interval; outliers trimmed (n = 23), paired t-test p = .42, uncorrected." }
      ] },
    { title: "Braking and stopping",
      paragraphs: [
        "Said: 3 of 25 thought the sounds changed \"Braking and stopping (red lights, the car ahead stopping)\" (mean 2.84). \"Approaching the stop, I could slow down calmly and come to a smooth stop in one go (no hard braking, no repeated dabs on the brake)\" was rated 4.52, 4.56 and 4.88 (−0.04, p = .86).",
        "Did: the 90th percentile of deceleration over the last 50 m before the destination was 2.68, 2.75 and 2.76 m/s²; −0.07 [−0.31, 0.18], p = .57 (n = 25). No difference. In an exploratory measure, speed 40 m before the destination was 1.45 km/h higher with background only (p = .010)."
      ],
      figures: [
        { src: "img/studies/driving/said_4_braking.png", w: 428, h: 251,
          alt: "A row of 25 squares, 3 dark; the statement on a smooth stop; mean ratings close together for the three sounds.",
          caption: "Said. Squares as above; mean rating per sound in the urban free drive with 95 % confidence interval, n = 25. The statement is shown without its example in brackets." },
        { src: "img/studies/driving/did_4_braking.png", w: 428, h: 251,
          alt: "90th percentile of deceleration in m/s² per driver and sound; the three means lie close together.",
          caption: "Did. 90th percentile of deceleration over the last 50 m: one dot per driver, mean with 95 % confidence interval; no outliers (n = 25), paired t-test p = .57, uncorrected. The line below is an exploratory result for all 25 drivers." }
      ] },
    { title: "The four driving measures",
      paragraphs: [
        "Urban free drive. A driver with any value beyond 1.5 times the interquartile range was removed from that measure. Paired t-tests computed for this comparison, not corrected for multiple tests."
      ],
      table: {
        head: ["Aspect", "Measure", "Background only / EV / ICEV", "Background only − EV [95 % CI]", "n", "p"],
        rows: [
          ["Speed", "Speeding amount per ride (km/h · s above 30 km/h)", "27.8 / 16.2 / 22.8", "+11.6 [2.7, 20.4]", "21", ".013"],
          ["Sense of acceleration", "Red-light launches reaching 30 km/h (%)", "44.9 / 32.1 / 39.1", "+12.8 [5.2, 20.4]", "25", ".002"],
          ["Following distance", "Time headway behind other cars (s)", "6.01 / 5.80 / 5.68", "+0.21 [−0.32, 0.74]", "23", ".42"],
          ["Braking and stopping", "90th percentile of deceleration, last 50 m (m/s²)", "2.68 / 2.75 / 2.76", "−0.07 [−0.31, 0.18]", "25", ".57"]
        ]
      } },
    { title: "Votes at the end",
      paragraphs: [
        "After the urban free drive each driver answered several questions by naming one sound. \"Most often over 30 km/h without noticing\": background only 13, EV sound 9, ICEV sound 3 (exact multinomial test, p = .038, not adjusted). \"Wanted in my own car, in town\": 3, 10 and 10; 23 of 25 named a sound, 2 had no preference (p = .111)."
      ],
      figures: [
        { src: "img/studies/driving/votes.png", w: 502, h: 298,
          alt: "Dot counts per sound for two questions: most often over 30 km/h without noticing, 13 background only, 9 EV sound, 3 ICEV sound; wanted in my own car in town, 3, 10 and 10.",
          caption: "End-of-drive votes, one sound per driver (n = 25; for the second question 2 had no preference)." }
      ] },
    { title: "Caveats",
      paragraphs: [
        "Said and did are compared for the group only: a driver's rating difference did not predict the same driver's driving difference (no correlation survived correction). Drivers' estimates of their own speed relative to the limit did not differ between sounds (all p ≥ .34). The trimmed tests are uncorrected; the manuscript's corrected results use all 25 drivers. With background only, mean deceleration over the last 50 m was 0.11 m/s² higher and the car stopped 1.2 m farther from the destination (uncorrected, not plotted)."
      ] }
  ],

  references: [
    { text: "Journal article in preparation.", link: "" }
  ]
};
