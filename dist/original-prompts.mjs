export const originalPrompts = [];

export const promptImages = {
  'qa-continuity': { width: 900, height: 220, alt: 'Electron continuity equation ∂n/∂t = Dₙ · ∂²n/∂x² + μₙ · E · ∂n/∂x + G − R. The four terms on the right are numbered 1 through 4.' },
  'qa-nmos-drain-sweep': { width: 901, height: 615, alt: 'NMOS with gate at 1 V, body and source at 0 V, and variable drain voltage.' },
  'qa-nmos-gate-sweep': { width: 901, height: 626, alt: 'NMOS with drain at 1 V, body and source at 0 V, and variable gate voltage.' },
  'qa-nmos-current-equation': { width: 901, height: 120, alt: 'I_D = μ · W/L · C_OX · [(V_GS − V_TH) · V_DS − ½V_DS²].' },
  'qa-nmos-bias': { width: 900, height: 664, alt: 'NMOS with drain at 1 V, gate at 0.8 V, and body and source at 0 V.' },
  'qa-pmos-switch': { width: 901, height: 1267, alt: 'PMOS with source at 3 V, gate and body at 0 V, and drain connected through R_L of 0.1 MΩ to ground.' },
  'jan22-mos-saturation-equation': { width: 901, height: 132, alt: 'I_D = ½ · μ · W/L · C_OX · (V_GS − V_TH)².' },
  'jan22-finfet': { width: 901, height: 642, alt: 'FinFET cross-section with a gate around the raised fin, labeled source, drain, channel, width W and length L.' },
  'apr26-mos-saturation-equation': { width: 901, height: 152, alt: 'I_D = ½ · μ · W/L · C_OX · (V_GS − V_TH)².' },
  'apr26-finfet': { width: 901, height: 649, alt: 'FinFET cross-section with a gate around the raised fin, labeled source, drain, channel, width W and length L.' },
  'oct26-pmos-bias': { width: 901, height: 516, alt: 'PMOS with source and body at 1 V, gate at 0 V, and variable drain voltage.' },
};

function addSection(source, topic, entries) {
  for (const [ref, id, prompt, options] of entries) {
    originalPrompts.push({ source, topic, ref, id, prompt, ...options });
  }
}

// PDF line wrapping is removed. Wording, punctuation, and the order of subparts
// follow the source, including where two prompts test the same concepts.
addSection('qa', 'history', [
  ['1', 'history-eight', `“Traitorous Eight”
• What is meant by “Traitorous Eight”?
• Why did 8 people leave their old company and started their own company?
• Which company did they leave?
• What was the name of the company they founded?`],
  ['2', 'history-ic', `First integrated circuit
• Who invented the first integrated circuit?
• When was the first patent filed for this invention?
• Which company built the first commercially available integrated circuit?`],
  ['3', 'history-point-contact', `Bipolar transistor
• Who invented the contact point transistor?
• When was it?
• At which company was this transistor invented?
• Which company, in what is now Silicon Valley in the USA, was the first to manufacture silicon-based bipolar transistors?
• Who founded this company and when?`],
  ['4', 'history-fet', `Field-effect transistor
• Who filed the first patents on the Field-effect transistor principle?
• When was it?`],
  ['5', 'history-tyranny', `Tyranny of Numbers
• What is meant by the Tyranny of Numbers?
• Why wasn’t it possible to increase the performance of computers in the 1960ies?`],
  ['6', 'history-moore', `Moore’s Law
• Who wrote the famous article “Cramming More Components onto Integrated Circuits”?
• What is the meaning of Moore’s Law?`, { points: [0, 1] }],
]);

addSection('qa', 'physics', [
  ['1', 'physics-bands', 'Please sketch the simplified band diagrams for metals, semiconductors, and insulators. Please indicate the different bands. What is the difference between a semiconductor and an insulator?'],
  ['2', 'physics-temperature', 'Please sketch the charge carrier concentration of n-doped silicon as function of 1/T, where T is the temperature. Please indicate the different regions.'],
  ['3', 'physics-transport', 'There are drift and diffusion currents. Please explain what this means and on what quantities they depend.'],
  ['4', 'physics-fermi', 'What is the Fermi-level? What happens to the Fermi-level in a doped semiconductor?'],
  ['5', 'qa-physics-temperature-coefficients', 'Explain briefly the reason for different temperature coefficients of semiconductors and metals.', { answerKey: 'physics-resistivity', title: 'Temperature coefficients of semiconductors and metals' }],
  ['6', 'physics-resistivity', 'Why do intrinsic semiconductors have a negative temperature coefficient of resistivity?Why do metal have a positive the temperature coefficient of resistivity?'],
  ['7', 'physics-conductivity', 'State in simple words: what does the conductivity of the semiconductor depend on?', { points: [0, 1] }],
  ['8', 'physics-increase', 'You want to increase the conductivity of a semiconductor. Please explain two things you can do.'],
  ['9', 'physics-continuity', 'What’s the name of the formula below? What do the individual parts 1, 2, 3, and 4 represent?', { promptImage: 'qa-continuity' }],
  ['10', 'qa-physics-carrier-equation', 'Which formula can be used to obtain the charge carrier concentrations in semiconductors? What is the physical meaning of the different parts of this formula?', { answerKey: 'physics-continuity', title: 'Carrier concentration equation', promptImage: 'qa-continuity' }],
  ['11', 'physics-doping', 'What is doping? Are there different types of doping? How do they influence the charge carrier densities?'],
  ['12', 'physics-distribution', 'Please sketch the Fermi function 𝐹 as a function of 𝐸/𝐸𝐹 for two different temperatures and indicate which curve belongs to the higher temperature. What does the Fermi function 𝐹 tell us?', { points: [0, 2] }],
  ['13', 'physics-scattering', 'Which types of scattering mechanisms for charge carriers have we encountered during the lecture? What physical force causes charge carrier scattering?'],
  ['14', 'qa-physics-transport-mechanisms', 'Which types of charge transport mechanisms have we encountered during the lecture? Which quantities are their major driving forces?', { answerKey: 'physics-transport', title: 'Charge transport mechanisms', points: [0, 2] }],
  ['15', 'physics-mobility', 'What is the meaning of the mobility of charge carriers? Please discuss two factors that influence the mobility.'],
]);

addSection('qa', 'diode', [
  ['1', 'diode-depletion', 'Please sketch the cross-section of a diode. What forms in-between the different doped regions? Please explain the process on how this region is formed.'],
  ['2', 'diode-iv', 'Please outline the principle approach to calculate the current-voltage relation of a diode. What were the individual steps during the calculation, e.g. where did we start, have we assumed anything, etc.?'],
  ['3', 'diode-rectification', 'Please sketch the energy bands along a diode. Use your sketch to explain why a diode conducts current in one direction only.'],
  ['4', 'diode-built-in', 'Briefly answer (you can use band diagram): what is a built in voltage in p-n junction and what quantities does it depend on?'],
  ['5', 'diode-bias', 'What happens with the built-in voltage in forward and in reverse bias condition?'],
  ['6', 'diode-battery', 'Can the built in voltage be used as a battery? (how/why)'],
  ['7', 'diode-current', 'Explain briefly which current is dominating in the forward bias?', { points: [0, 1], title: 'Forward diode current' }],
  ['8', 'diode-led', 'Please sketch the band diagrams for a direct and an in-direct bandgap semiconductor. Which one is used to produce light emitting diodes (LEDs)?'],
  ['9', 'diode-base', 'We have an npn bipolar junction transistor with a certain base width. If we would increase the base width, the collector current would become smaller. Please explain why.'],
]);

addSection('qa', 'fab', [
  ['1', 'fab-defects', 'What leads to defects in semiconductor devices? At which manufacturing stage can they form?'],
  ['2', 'fab-doping', 'Which semiconductor doping methods in IC fabrication are known to you? Describe one of them.(bolje uzmi ion implantation)'],
  ['3', 'fab-finfet', 'Which problems in device scaling are addressed by FinFET transistors?'],
  ['4', 'fab-silicon', 'Which properties make Silicon the most widely used semiconductor for integrated circuits?'],
  ['5', 'qa-fab-silicon-advantages', 'Why most integrated circuits are based on silicon? What are the advantages of this material with respect to other semiconductors?', { answerKey: 'fab-silicon', title: 'Silicon compared with other semiconductors' }],
  ['6', 'fab-defect-effects', 'What can be a possible consequence of crystal defect in integrated circuit? Write down an example of undesired effect in MOS transistor, diode or a passive component.'],
  ['7', 'fab-masks', 'How does the number of masks necessary for photolithography in IC fabrication scale with process node? What is the reason for this (Increasing / Decreasing?) trend?'],
  ['8', 'qa-fab-doping-profile', 'What is called the process step(s) to tailor p-type or n-type regions on semiconductor wafer? Which parameters control the dopant concentration and profile?', { answerKey: 'fab-doping', title: 'Tailoring the dopant profile' }],
  ['9', 'fab-leakage', 'Why drain-source leakage current becomes a problem in IC process scaling? What are the possible solutions to reduce this leakage current?'],
  ['10', 'fab-steps', 'Name 5 process steps in fabrication of ICs, for each step say - what is the purpose (forming layers, removing layers, changing semiconductor conductivity, pattern definition).'],
  ['11', 'fab-wafer', 'What are the important steps in silicon wafer fabrication?'],
  ['12', 'fab-local-doping', 'What is the role of local doping of silicon wafer in IC fabrication?'],
  ['13', 'fab-tsv', `How do the following advanced technologies help with CMOS miniaturization?
• TSV (through silicon via),
• FinFET`],
  ['14', 'fab-purity', 'Why is high wafer purity important in integrated circuit manufacturing?'],
  ['15', 'fab-crystal', 'Why the starting material for integrated circuits fabrication must be a crystalline semiconductor (in a form of crystal)?'],
  ['16', 'qa-fab-crystal-defects', 'Why the presence of so-called “defects” is a problem in the starting material for IC fabrication?', { answerKey: 'fab-defect-effects', title: 'Defects in the starting crystal', points: [0] }],
  ['17', 'fab-prevention', 'How the creation of additional defects is prevented during fabrication of integrated circuits? (consider the environment and the environmental conditions)'],
  ['18', 'fab-lithography', 'What is a lithography process and what is it used for?', { points: [0, 1, 2] }],
  ['19', 'fab-cleanroom', 'What is a cleanroom? Why IC must be fabricated in a cleanroom?'],
  ['20', 'fab-cost', 'What are the main contributors to cost of an integrated circuit?'],
  ['21', 'fab-scaling', 'Why are integrated circuits continuously scaled down?'],
  ['22', 'fab-scaling-limits', 'What difficulties are observed when scaling down CMOS IC?'],
]);

addSection('qa', 'mos', [
  ['1', 'mos-surface', 'Describe the state of accumulation, depletion and strong inversion under the gate of NMOS transistor.'],
  ['2', 'mos-body-bias', 'Why for proper operation bulk terminal of NMOS transistor has to be biased with voltage lower than source terminal?'],
  ['3', 'mos-output', 'Draw output characteristics of MOS transistor with indication of linear and saturation region as well as the pinch-off voltage. What happens under the MOS gate at pinch-off?'],
  ['4', 'mos-clm-case', `Assume the following potential values at NMOS terminals: Gate 1V, Source 0V, Drain 2V, Bulk 0V and threshold VTH=0.5 V.
• How do you describe the mode of operation of this structure: (accumulation, flat-band, depletion or inversion)? Justify your answer.
• What is the operating region of this transistor? Justify your answer.
• What happens if the drain voltage is increased to 3V? Think of the transistor current equation and name the effect that can be observed.`],
  ['5', 'mos-threshold', 'What is the threshold voltage? Explain it either using the relevant terms (e.g. accumulation, depletion, strong inversion) or indicating the characteristic points on band diagram.', { points: [0] }],
  ['6', 'mos-drain-sweep', `Consider N-channel MOS transistor with threshold voltage of 0.5 𝑉. Terminal voltages are as shown in the Figure.
• In which region does this transistor operate if we apply drain voltage of 0 𝑉 ?
• What will happen if we increase the drain voltage to 1 𝑉 ?
• What will happen if we further increase the drain voltage above zero ?`, { promptImage: 'qa-nmos-drain-sweep' }],
  ['7', 'mos-gate-sweep', `Now terminal voltages are as shown in the Figure.
• List possible scenarios what might happen when gate voltage is increased from zero to higher values.`, { promptImage: 'qa-nmos-gate-sweep', contextRef: '6' }],
  ['8', 'mos-linear-model', `Given below is MOSFET current equation.
• What are the limits of the biasing conditions (𝑉𝐺𝑆 and 𝑉𝐷𝑆) where the equation applies?
• What other simple model(s) can you use outside of these limit-conditions?`, { promptImage: 'qa-nmos-current-equation' }],
  ['9', 'mos-region-from-diagram', 'What is the operating region of the N-channel MOSFET with terminal bias as indicated? Assume 𝑉𝑇𝐻 = 0.5𝑉.', { promptImage: 'qa-nmos-bias' }],
  ['10', 'qa-mos-surface-threshold', 'Describe the state of accumulation, depletion and strong inversion under the gate of NMOS transistor. What is “threshold voltage” in NMOS transistor?', { answerKey: 'mos-surface', supplement: { answerKey: 'mos-threshold', points: [0] }, title: 'NMOS surface regimes and threshold voltage' }],
  ['11', 'mos-nmos-structure', 'Draw top view and cross-section of NMOS transistor. Indicate width (𝑊) and length (𝐿) and the parasitic diodes.'],
  ['12', 'mos-negative-drain', `Consider an NMOS transistor with threshold voltage of 0.6 𝑉 and with fixed terminal voltages: bulk voltage of 0 𝑉, source voltage of 0 𝑉, gate voltage of 1.8 V:
• In which region does this transistor operate if we apply drain voltage of 1 𝑉 ?
• What will happen if we reduce the drain voltage below 0 𝑉 ?`],
  ['13', 'mos-pmos-switch', 'The PMOS transistor in the schematic on the right should act as a switch. There is something very wrong in this circuit. Fix it and explain.', { promptImage: 'qa-pmos-switch' }],
  ['14', 'mos-pmos-sweep', 'Consider PMOS transistor with threshold voltage of 0.5 V. and source, drain and bulk terminals grounded. Describe what happens with the minority and the majority charge carriers when gate voltage decreases from 1V to -1V.s In particular point out at which condition the channel between drain and source is formed.'],
  ['15', 'qa-mos-nmos-current-region', 'Consider NMOS transistor with oxide capacitance of COX = 10 fF/µm², channel width W = 1 µm, channel length = 0.1 µm. the transistor has threshold of 0.5 V. In which region does this transistor operate if we apply gate-source voltage of 0.8 V, drain-source voltage of 0.2 V and bulk-source voltage of 0V?', { answerKey: 'mos-current-calc', points: [0], title: 'Operating region before calculating drain current' }],
  ['16', 'mos-current-calc', 'Calculate drain current of the above (see question 15) transistor taking as electron mobility the value of intrinsic silicon at room temperature µe = 1400 cm² /Vs.', { points: [1], contextRef: '15' }],
]);

addSection('jan22', 'history', [
  ['1A', 'jan22-history-eight', `“Traitorous Eight”
• What is meant by “Traitorous Eight”?
• Why did 8 people leave their old company and started their own company?
• Which company did they leave?
• What was the name of the company they founded?`, { answerKey: 'history-eight' }],
  ['1B', 'history-impact', `First integrated circuit
• Why was the invention of the microchip so important?
• What problem could be solved with the chip?
• Who invented the first integrated circuit?
• When was the invention made?`],
]);

addSection('jan22', 'physics', [
  ['2A', 'physics-intrinsic', 'What are “intrinsic charge carriers” in semiconductor? What parameters influence their concentration? and in which direction?'],
  ['2B', 'physics-resistor', `We need a semiconductor resistor with resistivity value constant between −40℃ and 20℃. The following doping concentrations are available:
1 ∙ 10¹⁰ pairs/cm³
1 ∙ 10¹³ pairs/cm³
1 ∙ 10¹⁵ pairs/cm³
Knowing that intrinsic charge carrier concentration in Si at room temperature is 1.45 ∙ 10¹⁰ pairs/cm³ which doping concentration do you choose? Why?`],
  ['2C', 'jan22-physics-transport', 'There are drift and diffusion currents. Explain briefly their nature and on what quantities they depend.', { answerKey: 'physics-transport' }],
]);

addSection('jan22', 'diode', [
  ['3A', 'jan22-diode-depletion', 'Sketch the cross-section of p-n diode, indicating the “space charge region”. Explain the processes that lead to its formation.', { answerKey: 'diode-depletion' }],
  ['3B', 'jan22-diode-forward', 'Explain why diffusion current dominates the forward conduction of diode. Use appropriate equation/expressions or band diagram or description of relevant phenomena.', { answerKey: 'diode-current', points: [0, 1], title: 'Forward diode conduction' }],
]);

addSection('jan22', 'mos', [
  ['C(A)', 'jan22-mos-threshold', 'What is the “threshold voltage”. What does it depend on?', { answerKey: 'mos-threshold' }],
  ['C(B)', 'mos-saturation-model', `Given is the transistor current equation in the saturation region:
What makes it inaccurate or invalid:
- when varying VDS voltage into deeper saturation
- when varying VGS voltage into subthreshold region`, { promptImage: 'jan22-mos-saturation-equation', imageAfterLead: true }],
  ['C(C)', 'mos-exam-bias', `Consider n-channel MOSFET with threshold voltage of 0.5V and terminals biased as follows:
Source - 0V, Bulk - 0V, Gate - 0.7V, Drain - 0.3V
Analyse the operating region.`],
]);

addSection('jan22', 'fab', [
  ['D(A)', 'jan22-fab-silicon', 'Which key properties make Silicon the most widely used semiconductor for integrated circuits?', { answerKey: 'fab-silicon' }],
  ['D(B)', 'fab-etching', `In IC manufacturing the etching step is performed multiple times. Give an example when this process step must be performed
• which layer is etched
• for which purpose`],
  ['D(C)', 'jan22-fab-finfet', 'Describe the reasons for moving from planar MOSFET to FinFET illustrated below. What challenges are solved and how, by having this “wrap-around” gate architecture?', { answerKey: 'fab-finfet', promptImage: 'jan22-finfet' }],
]);

addSection('jan26', 'history', [
  ['1A', 'jan26-history-eight', `Which of the following best describes the term “Traitorous Eight” ?
a) A group of eight archaeologists who stole artifacts after uncovering an ancient Egyptian tomb.
b) A reference to Snow White and the Seven Dwarfs for their treason against the Queen.
c) Members of a legendary rock band from the 1980s known for their controversial decisions.
d) A group of eight prominent researchers who left their employer to start their own company.
e) A group of scientists who were expelled from a tech company for leaking classified information.`, { answerKey: 'history-eight-choice' }],
  ['1B', 'history-evolution', `Semiconductor Technology and Industry Technology Evolution
Explain the technological evolution of the semiconductor industry from the invention of the transistor to modern processors, memories, and wireless communication systems. In your answer, address the role of lithography and computer-aided design (CAD) tools in enabling this development.`],
]);

addSection('jan26', 'physics', [
  ['2A', 'physics-si-gaas', 'Discuss key differences in technological properties and electrical parameters of circuits/devices based on Silicon and based on Gallium Arsenide.'],
  ['2B', 'physics-fermi-temp', 'Consider N-type doped semiconductor at room temperature. Explain how/why the Fermi level changes (does it change?) when the temperature increases.', { answerKey: 'physics-fermi-n-temperature', points: [1, 2] }],
]);

addSection('jan26', 'diode', [
  ['3A', 'jan26-diode-current', 'Drift and diffusion currents are relevant charge transport mechanisms in p-n junction. Which mechanism dominates in forward bias diode, which one in reverse bias? Explain why.', { answerKey: 'diode-current' }],
  ['3B', 'diode-latchup', 'In which circuits the “latchup” phenomenon can occur? Explain the mechanism and consider what could encourage it or prevent it (doping level, electrical properties such as gain or resistivity, physical spacing, epitaxial wafer, ..).'],
]);

addSection('jan26', 'mos', [
  ['4A', 'mos-parasitic-cap', 'Draw cross-section of a N-channel MOSFET and indicate the parasitic capacitances. Highlight the capacitances that change when drain voltage changes.'],
  ['4B', 'mos-bias-examples', `We have a N-channel MOSFET enhancement type (normally off), with threshold voltage of 0.5 V. Propose voltage values of G, B, D, S terminals in order to bias the transistor:
• In strong inversion mode, in saturation region
• In accumulation mode`],
]);

addSection('jan26', 'fab', [
  ['5A', 'jan26-fab-crystal', 'Why does the semiconductor material for CMOS fabrication have to be a crystal?', { answerKey: 'fab-crystal' }],
  ['5B', 'jan26-fab-implantation', 'What is the implantation process used for in CMOS fabrication. What the most important control parameters that influence this process.', { answerKey: 'fab-ion-implantation' }],
  ['5C', 'jan26-fab-finfet', 'Describe the reasons for moving from planar MOSFET to FinFET. What challenges are solved and how?', { answerKey: 'fab-finfet' }],
]);

addSection('apr26', 'history', [
  ['1A', 'apr26-history-transistor', `Bipolar transistor
• Who invented the contact point transistor?
• When was it?`, { answerKey: 'history-point-contact-date' }],
  ['1B', 'apr26-history-ic', `First integrated circuit
• Who invented the first integrated circuit?
• Which company built the first commercially available integrated circuit?
• When was the first patent filed for this invention?`, { answerKey: 'history-ic' }],
]);

addSection('apr26', 'physics', [
  ['2A', 'apr26-physics-conductivity', 'What does the conductivity of semiconductors depend on?', { answerKey: 'physics-conductivity', points: [0, 1] }],
  ['2B', 'apr26-physics-fermi', 'Assume n-type semiconductor. Where is the initial Fermi energy (with respect to E_C, E_V, E_i) ? What happens with the Fermi energy level when the temperature increases?', { answerKey: 'physics-fermi-n-temperature', points: [0, 1] }],
  ['2C', 'physics-generation', 'What is generation and recombination in semiconductors? Give an example of a device, its region, and specific conditions where the recombination process occurs.'],
]);

addSection('apr26', 'diode', [
  ['3A', 'diode-leakage', 'What is the origin of the leakage current of a diode in reverse bias? How does it depend on the temperature?'],
  ['3B', 'apr26-diode-current', 'In which diode bias condition will drift current, and in which condition will diffusion current dominate? Explain.', { answerKey: 'diode-current' }],
]);

addSection('apr26', 'mos', [
  ['4A', 'apr26-mos-threshold', 'Explain what is the “threshold voltage” in MOSFET transistor. What does it depend on?', { answerKey: 'mos-threshold' }],
  ['4B', 'apr26-mos-saturation-model', `Given is the transistor current equation in the saturation region:
What makes it inaccurate or invalid:
- when varying VDS voltage
- when varying VGS voltage`, { answerKey: 'mos-saturation-model', promptImage: 'apr26-mos-saturation-equation', imageAfterLead: true }],
  ['4C', 'mos-linear-example', 'Consider n-channel MOSFET with a threshold voltage of 0.6V. Propose the voltages of its 4 terminals to ensure operation in the linear region.'],
]);

addSection('apr26', 'fab', [
  ['5A', 'fab-alternatives', `Semiconductor materials:
- Why does silicon dominate the market of integrated circuits?
- Give an example of other semiconductor material and a corresponding integrated device (or integrated circuit), where silicon could not be used, or would have worse performance. Explain why.`, { supplement: { answerKey: 'fab-silicon', points: [0, 1] }, title: 'Silicon and alternative materials' }],
  ['5B', 'apr26-fab-lithography', 'Describe the lithography process, its importance and challenges in CMOS fabrication.', { answerKey: 'fab-lithography' }],
  ['5C', 'apr26-fab-finfet', 'Describe the benefits of the FinFET device shown below. What challenges are solved and how, by having this “wrap-around” gate architecture?', { answerKey: 'fab-finfet', promptImage: 'apr26-finfet' }],
]);

addSection('oct26', 'history', [
  ['1A', 'oct26-history-transistor', `Bipolar transistor
• Who invented the contact point transistor?
• When was it?`, { answerKey: 'history-point-contact-date' }],
  ['1B', 'oct26-history-eight', `Traitorous Eight
• What is meant by Traitorous Eight?
• Why did 8 people leave their old company and why they started their own company?
• Which company did they leave?
• What was the name of the company they founded?`, { answerKey: 'history-eight' }],
]);

addSection('oct26', 'physics', [
  ['2A', 'oct26-physics-conductivity', 'Which parameters define the semiconductor conductivity? Give an example under which circumstances the conductivity can change.', { answerKey: 'physics-conductivity' }],
  ['2B', 'oct26-physics-fermi', 'Consider a P-type doped semiconductor at room temperature. Explain why/why-not the Fermi level changes when the temperature increases.', { answerKey: 'physics-fermi-p-temperature' }],
]);

addSection('oct26', 'diode', [
  ['3A', 'oct26-diode-rectification', 'Why does the diode conduct current only in one direction? What is the dominating current conduction mechanism in forward bias? Explain.', { answerKey: 'diode-rectification', points: [1, 2], supplement: { answerKey: 'diode-current', points: [0] } }],
  ['3B', 'diode-step', `Assume step junction with donor concentration of 1e15 and acceptor concentration of 1e18 expressed in dopant atoms per cm³
- Sketch doping profile along the diode
- Sketch minority and majority charge carrier distribution along the diode, indicate space charge region (assume zero-bias)`],
]);

addSection('oct26', 'mos', [
  ['4A', 'mos-pmos-diodes', 'Draw cross-section of a P-channel MOSFET and indicate the parasitic diodes.'],
  ['4B', 'mos-pmos-exam', `Consider a PMOS transistor with threshold voltage of 0.5 𝑉 (absolute value) and terminals biased as shown below:
• In which region does this transistor operate if we apply drain voltage of 0 𝑉 ?
• How do you describe situation under the gate if we increase the drain voltage to 1 𝑉 ? (accumulation, depletion, strong inversion..)
• What will happen if we further increase the drain voltage ?`, { promptImage: 'oct26-pmos-bias', imageAfterLead: true }],
]);

addSection('oct26', 'fab', [
  ['5A', 'oct26-fab-crystal', 'Why the semiconductor material for CMOS fabrication has to be in the form of a crystal?', { answerKey: 'fab-crystal' }],
  ['5B', 'fab-layers', 'List process steps used in IC fabrication which are used to form new layers. Choose one of these processes and describe it.'],
  ['5C', 'oct26-fab-scaling-limits', 'How is MOSFET threshold voltage and leakage currents (drain, gate) influenced by scaling down the physical dimensions. Explain.', { answerKey: 'fab-scaling-limits', points: [0, 1] }],
]);
