window.DETAILS = window.DETAILS || {};
window.DETAILS.simulator = {
  basis: "tool",
  lead: "A fixed-base driving simulator built for this thesis, in which the cabin sound changes while the car stays the same.",

  card: [
    { label: "Use", text: "Driving experiments in which only the cabin sound changes: holding a speed, a baseline drive with limits and red lights, and an urban free drive in traffic." },
    { label: "Parts", text: "An Amesim model of an electric car, cabin sound synthesised in real time in Python, CARLA visuals, a wheel and pedals, headphones, and logging of driving and physiology." },
    { label: "Status", text: "Used in three driving experiments with the same 25 drivers, July to November 2026. Described in the journal manuscripts in preparation." }
  ],

  facts: [
    { value: "3", label: "cabin sounds on the same vehicle model: EV sound, ICEV sound, background only" },
    { value: "60 Hz", label: "vehicle model step and driving log" },
    { value: "3440 × 1440", label: "pixels on one ultrawide screen, 110° field of view" },
    { value: "±1 dB", label: "level at the ear against the synthesised signal, checked with an artificial head" }
  ],

  sections: [
    { title: "Purpose",
      paragraphs: [
        "The driving studies of this thesis ask whether the cabin sound changes how people drive. The sound must therefore change while everything else stays the same: the simulator uses one vehicle dynamics model, of an electric car, under every sound condition, and synthesises the cabin sound in real time from its state."
      ] },
    { title: "The parts",
      paragraphs: [
        "The vehicle model is an Amesim model of a battery-electric car (145 kW, about 1420 kg, single-speed transmission), exported as a functional mock-up unit (FMU) and stepped at 60 Hz. It passes speed, rotational speed and the load from the pedals to the sound engine.",
        "The visuals are rendered by CARLA 0.9.16 on an ultrawide monitor (3440 × 1440 pixels, 110° horizontal field of view), with a speedometer and a tachometer at the bottom of the screen. The driver uses a Thrustmaster T300RS steering wheel and its pedals; their inputs go back to the vehicle model.",
        "The program is written in Python. Position, speed, acceleration, pedal and steering inputs are logged at 60 Hz. Heart rate (chest strap) and electrodermal activity (wristband) are recorded alongside, synchronised through the Lab Streaming Layer (LSL). Drivers fill in a questionnaire after each sound block."
      ],
      figures: [
        { src: "img/studies/simulator/architecture.png", w: 720, h: 576,
          alt: "Block diagram: the driver's wheel and pedals feed the vehicle model; the vehicle model sends speed, rotational speed and the load from the pedals to the sound engine, which has three sounds (EV sound, ICEV sound, background only) and plays them over headphones; the visuals show the baseline drive and the urban free drive; a logging band records position, speed, acceleration, heart rate, electrodermal activity and the questionnaire.",
          caption: "Architecture of the simulator. The three sounds run on the same vehicle dynamics model; only the sound changes between conditions." }
      ] },
    { title: "How the sound follows the car",
      paragraphs: [
        "The sound engine is a real-time synthesis based on recordings. It uses sound models of the driver's position: tonal components as order amplitudes against rotational speed, and broadband noise as spectra against road speed or rotational speed. The sounds are models; they do not reproduce one particular car.",
        "In the EV sound, four motor orders follow the motor speed (77.3 rpm per km/h), with inverter components and with road and wind noise that follows the vehicle speed. Background only is the EV sound with the motor orders and inverter components switched off. The ICEV sound follows a virtual engine speed of 55 rpm per km/h, held at 900 rpm idle below 16.4 km/h, with no gear changes.",
        "The level of the tonal components follows the load from the pedals, the larger of the throttle position and 0.7 times the brake position: −6 dB with no pedal pressed, 0 dB at full throttle. The broadband noise does not depend on the pedals. Sound is played at 48 kHz over Beyerdynamic DT 990 Pro headphones with a fixed gain, calibrated once with an artificial head."
      ] },
    { title: "What was run on it",
      paragraphs: [
        "The same 25 drivers did three experiments on the simulator: holding 40 and 100 km/h on a straight road with the speedometer visible or hidden; a baseline drive through a town course with speed limits and red lights, followed by a car-following drive; and an urban free drive, ten taxi rides through a city with traffic and pedestrians at a limit of 30 km/h."
      ] }
  ],

  references: []
};
