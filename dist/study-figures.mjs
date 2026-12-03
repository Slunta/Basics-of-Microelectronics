const decks = {
  conductivity: 'Semiconductor Conductivity',
  doping: 'Doping and Crystals',
  diode: 'Diode and Bipolar Transistor',
  mos: 'MOS Transistor Operation',
  mosEffects: 'MOS Transistor: 2nd Order Effects',
};

function figure(file, deck, slide, height, alt, note) {
  return {
    src: `figures/${file}.webp`,
    width: 1321,
    height,
    alt,
    note,
    source: `TU Graz · ${decks[deck]} · slide ${slide}`,
  };
}

const cmosBodyDiodes = 'cmos-body-diodes';
const cmosAlt = 'CMOS cross-section marked with diode symbols at the transistor junctions. The PMOS is in the n-well on the left and the NMOS is in the p-type substrate on the right.';

export const studyFigures = {
  'physics-bands': [
    figure('material-band-diagrams', 'conductivity', 18, 572,
      'Energy bands for a semiconductor, insulator, partially filled metal, and overlapping-band semimetal.',
      'Compare the band gaps on the left with the partially occupied or overlapping bands on the right.'),
  ],
  'physics-temperature': [
    figure('carrier-concentration-inverse-temperature', 'doping', 17, 625,
      'Log carrier concentration versus reciprocal temperature, with the intrinsic, saturation, and freeze-out regions labeled.',
      'High temperature is on the left. The middle plateau is the extrinsic region, labeled saturation in the slide.'),
  ],
  'physics-distribution': [
    figure('fermi-dirac-distributions', 'conductivity', 24, 988,
      'Fermi–Dirac occupation probability versus E divided by the Fermi energy, plotted at 0, 100, 300, and 500 K.',
      'Compare the slopes where the finite-temperature curves cross at E = EF and F(E) = 0.5.'),
  ],
  'diode-depletion': [
    figure('junction-depletion', 'diode', 7, 351,
      'A p–n junction showing electrons and holes moving across the interface, with positive fixed ions on the n side and negative fixed ions on the p side.',
      'The dashed box marks the space-charge region. The large plus and minus symbols show the fixed dopant ions.'),
  ],
  'diode-rectification': [
    figure('junction-equilibrium-bands', 'diode', 10, 959,
      'Equilibrium p–n junction energy bands with a horizontal Fermi level and a built-in barrier.',
      'At zero bias, the band edges bend while the Fermi level stays flat.'),
    figure('junction-forward-bands', 'diode', 19, 1209,
      'Forward-biased p–n junction with the p side positive and a reduced energy barrier.',
      'Forward bias lowers the barrier by qVD.'),
    figure('junction-reverse-bands', 'diode', 17, 1150,
      'Reverse-biased p–n junction with the n side positive, a wider depletion region, and a higher energy barrier.',
      'Reverse bias widens the depletion region and increases the barrier.'),
  ],
  'diode-led': [
    figure('direct-and-indirect-gaps', 'doping', 57, 662,
      'Energy versus crystal momentum for GaAs and silicon. The gap arrow connects extrema at matching momentum in GaAs and different momenta in silicon.',
      'Compare the alignment of the conduction-band minimum and valence-band maximum in GaAs and silicon.'),
  ],
  'diode-step': [
    figure('step-junction-profiles', 'diode', 12, 1293,
      'Generic zero-bias junction showing the depleted interface above separate doping and carrier concentration profiles.',
      'The lecture plot uses the n side on the left and shows doping magnitudes. For the question’s net-doping sketch, use positive donors and negative acceptors. The depletion region extends much farther into the lightly doped n side for the stated concentrations.'),
    figure('step-junction-widths', 'diode', 13, 1110,
      'Zero-bias depletion width formulas for the n and p sides, labeled dn and dp.',
      'The ratio dn/dp is NA/ND, which is 1,000 for this question.'),
  ],
  'mos-output': [
    figure('nmos-output-curves', 'mos', 25, 699,
      'Drain current versus drain-to-source voltage for three gate voltages, with linear portions and saturation plateaus.',
      'The vertical guides mark the pinch-off voltages. The solid curves show the ideal current; the dotted tails extend the linear-region formula beyond its range.'),
    figure('nmos-channel-pinch-off', 'mos', 17, 1209,
      'NMOS cross-sections showing a continuous channel in the linear region and the channel tapering to pinch-off at the drain in saturation.',
      'The drain current still flows in the saturation cross-section.'),
  ],
  'mos-nmos-structure': [
    figure('nmos-device-geometry', 'mos', 7, 719,
      'Aligned NMOS top view and cross-section showing channel length along the source-to-drain direction and channel width perpendicular to it.',
      'Use the top view to label W and L and the cross-section to locate the source, drain, gate, and p-type body.'),
    figure(cmosBodyDiodes, 'mos', 6, 358, cmosAlt,
      'Read the NMOS on the right. Its p-type body is the diode anode and each n+ terminal is a cathode.'),
  ],
  'mos-parasitic-cap': [
    figure('nmos-parasitic-capacitances', 'mosEffects', 21, 786,
      'NMOS cross-section with six capacitances and an equivalent terminal circuit labeled CGD, CDB, CGS, CGB, and CSB.',
      'The drain-to-body junction capacitance is labeled C5 in the cross-section and CDB in the circuit.'),
  ],
  'mos-pmos-diodes': [
    figure(cmosBodyDiodes, 'mos', 6, 358, cmosAlt,
      'Read the PMOS on the left. Its p+ source and drain are the diode anodes and the n-well is the common cathode.'),
  ],
};
