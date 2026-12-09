window.DETAILS = window.DETAILS || {};
window.DETAILS.dyno = {
  basis: "tool",
  lead: "Four production cars, two of them battery-electric, were recorded on a chassis dynamometer in a semi-anechoic chamber in November 2025. Three recording systems ran at the same time, with the same channel layout and the same scenarios for every car.",

  card: [
    { label: "Question", text: "Record the cabin sound of electric, hybrid and combustion-engine cars under the same controlled conditions, for listening tests and for comparison between powertrains." },
    { label: "Method", text: "Four cars on a chassis dyno in a semi-anechoic chamber (22 dB(A) background). Sound-pressure microphones, a binaural headset and a 19-microphone sphere recorded in parallel." },
    { label: "Use", text: "The recordings supply the stimuli of the tonality listening tests, four cars of the cabin-sound comparison and the real-car test of the spatial decomposition." }
  ],

  facts: [
    { value: "4", label: "cars: EV1, EV2, HEV, ICEV" },
    { value: "3", label: "recording systems in parallel" },
    { value: "4", label: "scenarios: WOT, POT, free rolling, free driving" },
    { value: "22 dB(A)", label: "background level of the chamber" },
    { value: "0.9 km/h per s", label: "dyno speed ramp in the WOT and POT runs" }
  ],

  sections: [
    { title: "Why the recordings were made",
      paragraphs: [
        "The listening tests and the sound analyses of this thesis needed cabin recordings of electric, hybrid and combustion-engine cars made in the same way. On a chassis dynamometer in a semi-anechoic chamber the speed and the load are set by the test, and the chamber adds little sound of its own. Every car was recorded with the same channel layout and the same throttle and speed targets, so that the cars can be compared directly."
      ] },
    { title: "The cars",
      paragraphs: [
        "Two battery-electric cars with rear-wheel drive (EV1, EV2), a full hybrid with front-wheel drive (HEV), and a gasoline car with a 48 V mild-hybrid system (ICEV). The 48 V system of the ICEV does not drive the wheels under steady throttle, so the car is treated as a combustion-engine car; its manual gearbox was locked in third gear.",
        "The cars were recorded between 12 and 19 November 2025. The chamber has a background level of 22 dB(A). The single-axle dyno has a roller of 1.83 m diameter."
      ],
      figures: [
        { src: "img/studies/dyno/chips.png", w: 538, h: 94,
          alt: "Four labels: EV1 and EV2, battery-electric with rear-wheel drive; HEV, full hybrid with front-wheel drive; ICEV, gasoline 48 V mild hybrid in third gear.",
          caption: "The four cars and the codes used for them on this site." }
      ] },
    { title: "Three recording systems",
      paragraphs: [
        "A data-acquisition system (SCADAS) recorded four ½-inch sound-pressure microphones near ear height, a pair on a bracket at the driver's headrest and a pair at the right rear seat. On the same system were a near-field microphone beside a driven tyre, a triaxial accelerometer on the housing of the motor or engine, and the speed of the dyno drum; no CAN data were taken. The HEV and the ICEV also had a microphone behind the tail pipe.",
        "The driver wore a binaural headset (HEAD acoustics SQuadriga II with BHS II). A 19-capsule spherical microphone array (Zylia ZM-1) on the front passenger seat was rendered off-line to third-order Ambisonics. The three systems have no common clock; their recordings were aligned with a hand clap."
      ],
      figures: [
        { src: "img/studies/dyno/setup.png", w: 538, h: 253,
          alt: "Top view of a car on the dyno roller with the positions of the binaural headset, the sound-pressure microphone pairs at the driver and right rear seats, the 19-microphone sphere on the passenger seat, the tyre microphone, the accelerometer on the drive unit, the exhaust microphone and the engine outline for the HEV and ICEV.",
          caption: "Where the sensors were. The drawing shows a rear-driven car, as EV1 and EV2; in the HEV and the ICEV the driven axle, the roller, the drive unit and the tyre microphone were at the front." }
      ] },
    { title: "Four scenarios",
      paragraphs: [
        "In the full-throttle (WOT) and part-throttle (POT) runs the dyno raised the speed along the same linear ramp of about 0.9 km/h per s (for one of the electric cars from 7 to 112 km/h); the throttle set only the load. The ICEV started at 30 km/h because of the locked third gear. In free rolling the throttle was released and the dyno drove the car through the speed range. In free driving the dyno simulated the road load and the driver set the speed, and chose when to accelerate and decelerate."
      ],
      figures: [
        { src: "img/studies/dyno/scenarios.png", w: 538, h: 118,
          alt: "List of the four scenarios: WOT, full throttle on a dyno ramp from 7 to 112 km/h; POT, part throttle on the same 0.9 km/h per s ramp; free rolling, no throttle while the dyno sweeps the speed range; free driving, road-load simulation with the driver setting the speed.",
          caption: "The four scenarios run with each car." }
      ] },
    { title: "Where the data are used",
      paragraphs: [
        "Short excerpts of 3 s from these recordings are the stimuli of the tonality listening tests: the first experiment used 112 recorded excerpts of the four cars, the second used steady resyntheses of them at equal loudness. The four cars also join the comparison of cabin sound across powertrains, beside the road recordings of 36 cars. The spherical-array recordings of the two electric cars at full throttle are the real-car test of the spatial decomposition; that analysis is not yet published."
      ] },
    { title: "Where the work stands",
      paragraphs: [
        "The measurements are finished. The recordings are being prepared for the further analyses of the thesis."
      ] }
  ],

  references: []
};
