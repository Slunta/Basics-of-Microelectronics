export const topics = {
  history: 'Semiconductor history',
  physics: 'Semiconductor physics',
  diode: 'Diodes & BJTs',
  mos: 'MOS transistors',
  fab: 'Wafer & device fabrication',
};

export const sources = {
  qa: 'BOM Q&A',
  jan22: '25 Jan 2022',
  jan26: '30 Jan 2026',
  apr26: '17 Apr 2026',
  oct26: '9 Oct 2026',
};

const bank = [];
function add(id, title, prompt, answer, criteria, options = {}) {
  const topic = id.split('-')[0];
  bank.push({
    id, topic, title, prompt, answer,
    sources: ['qa'],
    ...options,
    criteria: criteria.map(([label, matches, conflicts = '']) => ({ label, matches, conflicts })),
  });
}

add('history-eight', 'The Traitorous Eight',
  'Who were the Traitorous Eight? Which company did they leave, why did they leave, and which company did they establish?',
  'Eight scientists and engineers left Shockley Semiconductor Laboratory in 1957. They disagreed with William Shockley’s management and research direction, including his emphasis on the four-layer diode, and founded Fairchild Semiconductor.',
  [['Eight researchers or engineers', 'eight|8'], ['They left Shockley Semiconductor Laboratory', 'shockley', 'left fairchild|quit fairchild|departed fairchild|resigned from fairchild|walked out of fairchild'], ['Disagreement with management or research direction', 'management|leadership|research direction|four layer diode|autonomy|management style|wanted to pursue their own ideas'], ['They founded Fairchild Semiconductor', 'fairchild', 'founded shockley|established shockley|formed shockley|started shockley|created shockley']],
  { sources: ['qa', 'jan22', 'jan26', 'oct26'] });
add('history-ic', 'The first integrated circuit',
  'Who developed the first integrated circuits? When was the first patent filed, and which company produced the first commercially available IC according to the course materials?',
  'Jack Kilby demonstrated his IC at Texas Instruments in 1958. Robert Noyce independently developed the planar silicon IC at Fairchild. Both filed patent applications in 1959. The course materials identify Fairchild Semiconductor as the first commercial supplier.',
  [['Jack Kilby', 'kilby'], ['Robert Noyce', 'noyce'], ['Patent filings in 1959', '1959'], ['Fairchild Semiconductor', 'fairchild']],
  { sources: ['qa', 'jan22', 'apr26'] });
add('history-point-contact', 'The point-contact transistor',
  'Who built the first point-contact transistor, when and where? Which Silicon Valley laboratory did William Shockley establish, and when?',
  'John Bardeen and Walter Brattain built the working point-contact transistor at Bell Telephone Laboratories in 1947. William Shockley directed the group and later developed the junction transistor. He established Shockley Semiconductor Laboratory, which began operating in California in 1956.',
  [['Bardeen and Brattain', 'bardeen&brattain'], ['Bell Laboratories, 1947', 'bell&1947'], ['Shockley Semiconductor Laboratory, 1956', 'shockley&1956']],
  { sources: ['qa', 'apr26', 'oct26'] });
add('history-fet', 'Early field-effect patents',
  'Who filed the early field-effect transistor principle patent, and when was the first application filed?',
  'Julius Edgar Lilienfeld filed his first field-effect patent application in Canada in 1925. His US application followed in 1926.',
  [['Julius Edgar Lilienfeld', 'lilienfeld'], ['First application in 1925', '1925']]);
add('history-tyranny', 'The tyranny of numbers',
  'What was the tyranny of numbers, and why did it limit the performance of computers built from discrete components?',
  'Increasing functionality required more discrete components and a rapidly growing number of individually made connections. Assembly, wiring, and faulty solder joints limited reliability, manufacturing scale, and practical performance.',
  [['More discrete components and connections', 'component&wir|device&interconnect|component&connection'], ['Assembly or reliability bottleneck', 'reliab|solder|manufactur|assembly|fail|hand wired|manually']]);
add('history-moore', 'Moore’s law',
  'Who wrote “Cramming More Components onto Integrated Circuits,” and what trend did it describe? Distinguish the original observation from the later revision.',
  'Gordon Moore wrote it in 1965. He observed that the economically optimal component count on an integrated circuit had doubled roughly every year and projected the trend forward. He later revised the expected doubling interval to about two years.',
  [['Gordon Moore', 'moore'], ['Doubling of components or transistors per IC', 'doubl&component|doubl&transistor'], ['Original annual period and later two-year period', 'year&two year|annual&2 year|12 month&24 month|year&every 2 year']]);
add('history-impact', 'Why the microchip mattered',
  'When was the first IC demonstrated? Why was the invention important, and what engineering problem did it address?',
  'Kilby demonstrated a working IC in 1958. Putting components and interconnections on one substrate reduced the discrete wiring and assembly burden, improved reliability, and enabled smaller and more complex circuits.',
  [['1958 demonstration', '1958'], ['Integration on one chip or substrate', 'one chip|single chip|one substrate|single substrate|same chip|same piece|common substrate|monolithic'], ['Reduced discrete wiring or improved reliability', 'wir|interconnect|reliab|assembly|solder']],
  { sources: ['jan22'] });
add('history-evolution', 'From transistor to modern ICs',
  'Trace the semiconductor industry from the first transistors to modern processors, memories, and wireless systems. What roles did lithography and CAD play?',
  'Discrete transistors gave way to monolithic ICs, planar silicon and CMOS, then very-large-scale integration for CPUs, dense memories, and mixed-signal and RF systems. Lithography patterns successively smaller, aligned features. CAD/EDA tools help designers simulate, synthesize, lay out, and verify circuits too complex to design manually.',
  [['Transistors to integrated circuits and dense integration', 'transistor&integrated circuit|discrete&ic|planar&cmos|vlsi'], ['Modern uses across logic, memory and RF', 'processor&memor&wireless|cpu&dram&rf|logic&memory&radio|cpu&memor&rf'], ['Lithography defines finer features', 'lithograph&pattern|lithograph&featur|lithograph&resolut'], ['CAD/EDA supports design automation or verification', 'cad&simulat|cad&layout|cad&verif|eda&design|computer aided design|cad&automat']],
  { sources: ['jan26'] });

add('physics-bands', 'Metal, semiconductor and insulator bands',
  'Sketch or describe simplified band diagrams for a metal, a semiconductor, and an insulator. Label the valence and conduction bands and explain the key difference.',
  'A metal has a partially filled band or overlapping valence and conduction bands. Semiconductors have a finite, relatively small gap between the valence and conduction bands. Insulators have a larger gap, so thermal excitation produces far fewer mobile carriers.',
  [['Metal has a partially filled band or overlapping bands', 'metal&overlap|metal&partially filled|metal&no gap|metal&no band gap'], ['Semiconductor has a smaller finite gap', 'semiconductor&small&gap|semiconductor&narrow&gap'], ['Insulator has a larger gap', 'insulator&larg&gap|insulator&wid&gap']],
  { sketch: true });
add('physics-temperature', 'Carrier concentration versus inverse temperature',
  'Sketch or describe the electron concentration of n-type silicon as a function of 1/T. Label the three regions in order from high temperature to low temperature.',
  'On a log n versus 1/T graph, the intrinsic regime is on the left at high temperature, where thermally generated electron–hole pairs dominate. The extrinsic plateau is in the middle, where donors are mostly ionized and n ≈ ND. At low temperature on the right, carriers freeze out as donors become incompletely ionized.',
  [['High-temperature intrinsic regime', 'intrinsic&high temperature|intrinsic&left|intrinsic&small 1/t'], ['Extrinsic plateau with ionized donors', 'extrinsic|plateau|donor ionization'], ['Low-temperature freeze-out', 'freeze out|freezeout|incomplete ionization']],
  { sketch: true });
add('physics-transport', 'Drift and diffusion',
  'Explain drift and diffusion currents. What drives each, and what physical quantities determine its magnitude?',
  'Drift is motion driven by the electric field; current depends on carrier density and mobility. Diffusion is net motion from high to low carrier concentration; current depends on the concentration gradient and diffusion coefficient. Electrons and holes have separate contributions.',
  [['Drift is driven by an electric field', 'drift&electric field|drift&field'], ['Drift depends on mobility and carrier density', 'mobil&densit|mobil&concentrat|qnmu|qpmu'], ['Diffusion is driven by a concentration gradient', 'diffus&gradient|diffus&high to low|diffus&higher concentration&lower concentration|diffus&downhill&concentrat|diffus&down&gradient'], ['Diffusion coefficient', 'diffusion coefficient|diffusivity|diffusion constant']],
  { sources: ['qa', 'jan22'] });
add('physics-fermi', 'Fermi level and doping',
  'What is the Fermi level? How does n-type or p-type doping move it relative to the intrinsic level and band edges?',
  'The Fermi level is the electron chemical potential; its equilibrium occupation probability is 1/2 for T > 0. Donor doping shifts it toward the conduction band. Acceptor doping shifts it toward the valence band.',
  [['Chemical potential or 50% occupancy', 'chemical potential|half filled|half occupied|50%|0.5&probab|equal chance|one half|1/2'], ['n-type toward the conduction band', 'n type&toward&conduction|n type&closer&conduction|n type&up|donor&conduction|n type&ec', 'n type&toward&valence'], ['p-type toward the valence band', 'p type&toward&valence|p type&closer&valence|p type&down|acceptor&valence|p type&ev', 'p type&toward&conduction']]);
add('physics-resistivity', 'Why temperature changes resistivity',
  'Why do intrinsic semiconductors usually have a negative temperature coefficient of resistivity while ordinary metals have a positive one?',
  'Higher temperature creates many more mobile electron–hole pairs in intrinsic semiconductors, and their increased density dominates the decrease in mobility. Metals have nearly constant carrier density, but stronger lattice vibrations scatter electrons more, lowering mobility and raising resistivity.',
  [['Intrinsic carrier generation increases with temperature', 'carrier&generat|electron hole&more|carrier concentration&increase|density&increase|thermal excitation'], ['In metals, increased phonon or lattice scattering reduces mobility', 'lattice&scatter|phonon&scatter|vibration&collision|metal&mobility&decreas']],
  );
add('physics-conductivity', 'What determines conductivity?',
  'State what sets a semiconductor’s conductivity and give one example of a change that affects it.',
  'Conductivity is σ = q(nμn + pμp). It depends on both electron and hole concentrations and their mobilities. Doping changes carrier density, heating changes intrinsic carrier density and mobility, and illumination can generate carriers.',
  [['Electron and hole carrier concentration', 'carrier&concentrat|carrier&densit|electron&hole&number|nmun&pmup'], ['Carrier mobility', 'mobil|drift speed|nmun&pmup'], ['Example: doping, heating or illumination', 'dop|temperature|heat|illumin|light|phonon']],
  { sources: ['qa', 'apr26', 'oct26'] });
add('physics-increase', 'Increasing conductivity',
  'Give two ways to increase semiconductor conductivity and explain how each works.',
  'Add donors or acceptors to raise the majority-carrier density, or heat the material in the intrinsic regime to generate more electron–hole pairs. Illumination above the band gap is another way to generate additional mobile carriers.',
  [['One mechanism: doping or heating', 'dop&carrier|donor&electron|acceptor&hole|heat&carrier|temperature&pair'], ['A second mechanism', 'dop&heat|dop&temperature|dop&light|dop&illumin|heat&light|temperature&illumin|temperature&light|donor&heat|acceptor&heat']],
  );
add('physics-continuity', 'The continuity equation',
  'Name the time-dependent equation for carrier density when the current is given by drift and diffusion. Explain the four contributions.',
  'It is the continuity equation with the drift–diffusion currents substituted. Local electron or hole density changes because of the spatial divergence of the diffusion current and of the drift current, plus generation and minus recombination.',
  [['Continuity equation', 'continuity|carrier conservation|conservation of charge'], ['Divergence or spatial derivative of drift and diffusion currents', 'drift&diffus&diverg|drift&diffus&spatial|gradient&current&drift&diffus'], ['Generation creates carriers', 'generat'], ['Recombination removes carriers', 'recombin']]);
add('physics-doping', 'Donors and acceptors',
  'What is doping? Compare donor and acceptor doping of silicon and state how both majority and minority carrier densities change.',
  'Doping is deliberately adding impurities. Pentavalent donors (e.g. phosphorus) increase electron density in n-type silicon. Trivalent acceptors (e.g. boron) increase hole density in p-type silicon. In equilibrium, increasing the majority concentration reduces the minority concentration because np = ni².',
  [['Intentional impurity introduction', 'add&impurit|introduc&impurit|insert&atom|intentional&impurit|deliberate&impurit'], ['Donors increase electron density', 'donor&electron|phosphorus&electron|pentavalen&electron'], ['Acceptors increase hole density', 'acceptor&hole|boron&hole|trivalen&hole'], ['Minority concentration decreases or mass action law', 'minority&decreas|minority&lower|np=ni^2|np=ni2|mass action|minority&reduc']]);
add('physics-distribution', 'The Fermi–Dirac distribution',
  'Sketch or describe the Fermi–Dirac function for two temperatures. What does it represent, where do the curves intersect, and which curve is more gradual?',
  'It is the probability that a state of energy E is occupied by an electron. At E = EF both curves are at 1/2. The colder curve is steeper; higher temperature broadens the transition from occupied states below EF to empty states above EF.',
  [['Probability of electron occupation', 'probab&occup|probab&filled|chance&electron'], ['Intersection at EF and 1/2', 'fermi&0.5|ef&0.5|half&fermi|50%&fermi|ef&1/2|ef&50%|ef&1/2|fermi&1/2'], ['Higher temperature broadens the curve', 'high&gradual|high&broad|high&flatter|high&less steep|low&steep|high&smear']],
  { sketch: true });
add('physics-scattering', 'Carrier scattering',
  'Name common mechanisms that scatter charge carriers in silicon and state what interaction changes their momentum.',
  'Important mechanisms include lattice-vibration (phonon) scattering and scattering by ionized impurities; rough interfaces also scatter carriers in inversion layers. The carrier’s interaction with the perturbed crystal potential, including the Coulomb field of charged impurities, changes its momentum.',
  [['Lattice or phonon scattering', 'phonon|lattice vibration|thermal vibration'], ['Ionized impurity scattering', 'ionized impurit|dopant ion|charged impurit|impurity scatter'], ['Interaction with electric or crystal potential', 'coulomb|electrostatic|electric field|crystal potential|electromagnetic']]);
add('physics-mobility', 'Carrier mobility',
  'What is mobility? Explain at least two factors that influence it.',
  'Low-field mobility is the magnitude of drift velocity divided by electric field. Higher temperature typically strengthens phonon scattering; higher ionized-dopant density increases impurity scattering. Both generally lower low-field mobility in their respective regimes.',
  [['Drift speed per electric field', 'drift&velocity&field|drift&speed&field|v/e|speed per field'], ['Temperature or phonon scattering', 'temperature|phonon|lattice vibration'], ['Doping or ionized impurity scattering', 'dop|impurit|ioniz|defect']]);
add('physics-intrinsic', 'Intrinsic carriers',
  'What are intrinsic charge carriers? Explain how temperature and the band gap affect their concentration.',
  'Intrinsic carriers are thermally generated electron–hole pairs, with n = p = ni in an undoped semiconductor. Higher temperature increases ni; a larger band gap decreases ni. Approximately ni = √(NC NV) exp(−Eg/2kT).',
  [['Thermally generated electron–hole pairs', 'thermal&electron&hole|heat&electron&hole|excited&valence&conduction'], ['Higher temperature increases carrier concentration', 'temperature&increase|hotter&more|heating&more', 'higher temperature&fewer'], ['Wider gap decreases carrier concentration', 'gap&decreas|gap&less|gap&lower|gap&fewer|gap&harder', 'larger band gap&more carrier']],
  { sources: ['jan22'] });
add('physics-resistor', 'Doping for a stable silicon resistor',
  'For a silicon resistor from −40 °C to 20 °C, choose between doping concentrations 10¹⁰, 10¹³, and 10¹⁵ cm⁻³ to minimize carrier-density variation. Room-temperature ni is 1.45 × 10¹⁰ cm⁻³. Explain.',
  'Of the listed values, 10¹⁵ cm⁻³ most clearly puts the material in the extrinsic regime throughout this range. Fully ionized dopants dominate the carrier concentration, making intrinsic generation relatively unimportant. Mobility can still vary with temperature, so resistivity is only approximately stable.',
  [['10¹⁵ cm⁻³', '10^15|10 15|1e15|1000000000000000'], ['Dopants dominate intrinsic carriers', 'dop&dominat|dop&much larger|extrinsic|ionized&intrinsic|intrinsic&negligible']],
  { sources: ['jan22'] });
add('physics-fermi-temp', 'Fermi level as temperature rises',
  'For n-type and p-type material initially in the extrinsic regime, where is the Fermi level relative to Ec, Ev, and Ei? What happens as the temperature increases, and why?',
  'It starts above Ei toward Ec in n-type material, and below Ei toward Ev in p-type material. As intrinsic carriers increasingly dominate, EF approaches Ei from above in n-type material and from below in p-type material.',
  [['n-type starts above Ei or near Ec', 'n type&above&ei|n type&conduction|donor&ec|n type&ec|n doped&conduction|n doped&ec|electron doped&conduction'], ['p-type starts below Ei or near Ev', 'p type&below&ei|p type&valence|acceptor&ev|p type&ev|p doped&valence|p doped&ev|hole doped&valence'], ['Both approach Ei as intrinsic carriers dominate', 'toward&intrinsic|approach&ei|toward&midgap|toward&mid gap|closer&ei|move&intrinsic']],
  { sources: ['jan26', 'apr26', 'oct26'] });
add('physics-generation', 'Generation and recombination',
  'Define carrier generation and recombination. Give an example naming a device, the region, and the conditions where recombination occurs.',
  'Generation creates an electron–hole pair when an electron is excited across the gap. Recombination removes an electron and a hole when an electron fills a hole. In a forward-biased diode, injected minority carriers recombine in the quasi-neutral regions; an LED’s active region under forward bias is another example.',
  [['Generation creates an electron–hole pair', 'generat&creat|generat&excita|generat&produce'], ['Recombination annihilates an electron–hole pair', 'recombin&remov|recombin&annihil|electron&fills&hole|electron&hole&recombin'], ['Device, region, and operating condition', 'diode&forward&neutral|led&forward&active|diode&forward&depletion|bjt&base&forward']],
  { sources: ['apr26'] });
add('physics-si-gaas', 'Silicon versus gallium arsenide',
  'Compare electrical and technological properties of silicon and GaAs. Identify applications for which each is well suited.',
  'Silicon has an indirect gap, a high-quality native SiO₂, inexpensive large wafers, and mature CMOS processing. GaAs has a direct gap and higher low-field electron mobility, which favor optoelectronics and some RF/microwave circuits. GaAs wafers are generally more expensive and fragile and lack an equally convenient native oxide.',
  [['Silicon advantages for CMOS manufacturing', 'silicon&oxide|silicon&cmos|silicon&cheap|silicon&wafer'], ['GaAs is direct gap; Si is indirect', 'gaas&direct|gallium arsenide&direct'], ['GaAs has higher electron mobility', 'gaas&mobil|gallium arsenide&mobil'], ['An application suited to GaAs', 'rf|microwave|laser|led|optoelectronic|high frequenc']],
  { sources: ['jan26'] });

add('diode-depletion', 'Formation of the depletion region',
  'Sketch or describe a p–n junction at equilibrium. How does its space-charge region form, and what are the signs of the fixed charges?',
  'Electrons diffuse from n to p and holes from p to n; recombination leaves a region depleted of mobile carriers. Fixed positive donors remain on the n side and fixed negative acceptors on the p side. Their electric field points from n to p and opposes further diffusion.',
  [['Majority carrier diffusion and recombination', 'diffus&recombin|electron&n to p&hole|holes&p to n&electrons'], ['Positive donors on the n side', 'positiv&donor|positiv&n side|positive ions&n type', 'negative donors'], ['Negative acceptors on the p side', 'negativ&acceptor|negativ&p side|negative ions&p type', 'positive acceptors'], ['Built-in electric field opposes diffusion', 'field&oppos|drift&balances|field&n to p']],
  { sources: ['qa', 'jan22'], sketch: true });
add('diode-iv', 'Deriving the diode I–V equation',
  'Outline the main assumptions and steps used to derive the ideal p–n diode current–voltage relation.',
  'Assume steady state, low injection, negligible depletion-region recombination and voltage drop in the neutral regions. Set injected minority-carrier densities at the depletion edges using the Boltzmann factor exp(qV/kT). Solve the neutral-region diffusion equations, evaluate the electron and hole diffusion currents at the edges, and add them to obtain I = IS[exp(qV/kT) − 1].',
  [['Steady state and low injection', 'steady state&low injection|low level injection|low injection'], ['Minority carrier boundary values set by bias', 'minority&boundar|minority&edge|boltzmann'], ['Solve diffusion equations in neutral regions', 'diffusion&equation|diffusion&neutral|diffusion length'], ['Add electron and hole currents to obtain the exponential law', 'electron&hole&current&exp|shockley|is&exp|saturation current&exponential']]);
add('diode-rectification', 'Why a diode rectifies',
  'Sketch or describe the bands across a p–n diode. Explain how bias changes the barrier and why forward current is much larger.',
  'At equilibrium the Fermi level is flat and the band edges bend across the depletion region. Forward bias lowers the barrier, exponentially increasing majority-carrier injection and subsequent minority-carrier diffusion. Reverse bias raises the barrier, suppresses injection, and leaves a small reverse current until breakdown.',
  [['Equilibrium band bending or a flat Fermi level', 'band&bend|fermi&flat|constant fermi'], ['Forward bias lowers the barrier and enables injection', 'forward&lower&barrier|forward&reduc&barrier|forward&inject', 'forward&increase&barrier'], ['Reverse bias raises the barrier and suppresses injection', 'reverse&rais&barrier|reverse&increas&barrier|reverse&suppress|reverse&small current', 'reverse&decreas&barrier']],
  { sources: ['qa', 'oct26'], sketch: true });
add('diode-built-in', 'Built-in potential',
  'What is the built-in voltage of a p–n junction, and which quantities set its magnitude?',
  'The space charge in the depletion region creates an electric field and a potential difference at equilibrium. For a nondegenerate abrupt homojunction, Vbi = (kT/q) ln(NA ND / ni²), so acceptor and donor concentrations, temperature, and intrinsic carrier concentration matter.',
  [['Potential caused by the depletion electric field', 'depletion&field|space charge&field|fixed charge&potential'], ['Donor and acceptor concentrations', 'donor&acceptor|na&nd|doping'], ['Temperature and intrinsic density', 'temperature&intrinsic|kt/q&ni']]);
add('diode-bias', 'How bias changes the depletion barrier',
  'How do forward and reverse bias change the effective depletion barrier and depletion width?',
  'Forward bias lowers the effective barrier to Vbi − VF and narrows the depletion region. Reverse bias raises it to Vbi + VR and widens the depletion region. Vbi itself denotes the equilibrium built-in potential.',
  [['Forward bias lowers the barrier and narrows the region', 'forward&lower&narrow|forward&reduc&width|forward&decreas&width|forward&smaller&barrier', 'forward&widen'], ['Reverse bias raises the barrier and widens the region', 'reverse&rais&widen|reverse&increas&width|reverse&larger&barrier|reverse&higher&wide', 'reverse&narrow']]);
add('diode-battery', 'Can a junction act as a battery?',
  'Can the equilibrium built-in voltage power an external circuit? Explain using the junction and the contacts.',
  'No. The contact potentials at the metal–semiconductor interfaces compensate the internal junction potential around a closed equilibrium circuit. The electrochemical potential is constant in equilibrium, so there is no externally available voltage to drive current.',
  [['No usable voltage at equilibrium', 'no|cannot|can not|zero terminal|no net'], ['Contact potentials cancel or electrochemical potential is uniform', 'contact&cancel|contact&compensat|contact&balance|electrochemical&constant|fermi&constant']]);
add('diode-current', 'Forward diffusion and reverse drift',
  'Which current mechanism dominates in a forward-biased diode and which dominates in reverse bias before breakdown? Explain both.',
  'Forward bias reduces the barrier and injects majority carriers across the junction. Once injected, they diffuse as minority carriers down their concentration gradients. Reverse bias suppresses injection; thermally generated minority carriers that reach the depletion region are swept across by its electric field, producing a small reverse current.',
  [['Forward bias is dominated by diffusion', 'forward&diffus', 'forward&drift dominated|forward&drift dominates|drift dominates in forward|drift current dominates in forward|forward bias is drift|drift in forward bias'], ['Injection across a lowered barrier', 'forward&inject|lower&barrier|reduc&barrier'], ['Reverse bias is dominated by drift', 'reverse&drift|reverse&swept', 'reverse&diffusion dominates|diffusion dominates in reverse|diffusion current dominates in reverse|reverse bias is diffusion|diffusion in reverse bias'], ['Field sweeps minority or thermally generated carriers', 'minority&field|minority&sweep|thermal&minority|field&sweep']],
  { sources: ['qa', 'jan22', 'jan26', 'apr26', 'oct26'] });
add('diode-led', 'Direct and indirect gaps',
  'Sketch or describe E versus k for direct- and indirect-gap semiconductors. Which is preferred for LEDs, and why?',
  'The conduction-band minimum and valence-band maximum occur at the same k in a direct gap, so electron–hole recombination can emit a photon efficiently. In an indirect gap they occur at different k, so a phonon is also typically needed to conserve crystal momentum. LEDs generally use direct-gap materials.',
  [['Direct gap extrema share momentum or k', 'same&momentum|same&k|same&wave vector|same&k value'], ['Indirect transitions require phonon assistance', 'phonon|different&momentum|different&k'], ['Direct-gap material for an LED', 'direct&led|direct&light emit|direct&photon']],
  { sketch: true });
add('diode-base', 'Base width and collector current',
  'At fixed base–emitter bias in forward-active operation, why does increasing the neutral base width of an NPN BJT reduce collector current?',
  'A wider neutral base lowers the minority-electron concentration gradient and gives injected electrons more opportunity to recombine before they reach the collector. Therefore the collector diffusion current is smaller. This is the inverse of the base narrowing involved in the Early effect.',
  [['Reduced minority carrier concentration gradient', 'gradient&lower|gradient&smaller|gradient&reduc|inverse&base width|diffus&gradient'], ['More base recombination or fewer carriers reaching collector', 'recombin|fewer&collector|less&reach']]);
add('diode-latchup', 'CMOS latch-up',
  'In what circuits can latch-up occur? Explain the parasitic mechanism, what can trigger it, and two ways to reduce the risk.',
  'Bulk CMOS can form coupled parasitic PNP and NPN transistors, equivalent to a PNPN thyristor. An injected transient can produce a voltage across well or substrate resistance and turn on the pair. Regenerative feedback creates a low-impedance supply path. Guard rings, close well/substrate taps, spacing that reduces parasitic gain, or a low-resistance epitaxial substrate help prevent it.',
  [['Bulk CMOS and parasitic PNP/NPN or SCR', 'cmos&pnp&npn|cmos&thyristor|cmos&scr|cmos&pnpn'], ['Regenerative feedback between the transistors', 'positive feedback|regenerat|self sustain|loop gain'], ['Carrier injection or a well/substrate voltage drop triggers it', 'inject|transient|voltage drop|well resistance|substrate resistance|esd'], ['Two prevention approaches', 'guard ring&tap|guard ring&spac|guard ring&epitax|tap&spac|tap&epitax|spacing&epitax|guard ring&low resistance|tap&lower resistance']],
  { sources: ['jan26'] });
add('diode-step', 'Asymmetric p–n step junction',
  'At equilibrium, describe the doping and carrier profiles of an abrupt p–n junction with ND = 10¹⁵ cm⁻³ and NA = 10¹⁸ cm⁻³. Where is the space-charge region?',
  'The net doping steps from −NA on the p side to +ND on the n side. Far from the junction, holes are approximately NA on the p side and electrons approximately ND on the n side; minority densities are ni²/NA and ni²/ND, respectively. Mobile carriers are depleted near the interface, and charge neutrality gives xp NA = xn ND, so the n-side depletion width is about 1,000 times larger.',
  [['Abrupt acceptor-to-donor doping step', 'abrupt|step&dop|step&acceptor|negative&positive|dop&steps|steps&na&nd'], ['Majority concentrations on the respective sides', 'holes&electrons&majority|hole&10^18&electron&10^15|hole&na&electron&nd'], ['Minority concentrations follow mass action', 'ni^2/na&ni^2/nd|minority&mass action|minority&ni^2'], ['Wider depletion region on lightly doped n side', 'depletion&wider&n side|depletion&lightly doped|depletion&1000|depletion&1,000|depletion&width&larger']],
  { sources: ['oct26'], sketch: true });
add('diode-leakage', 'Reverse diode leakage',
  'What causes reverse current before breakdown, and why does it increase with temperature?',
  'Thermally generated minority carriers diffuse to the junction and are swept by the depletion-region electric field. Generation inside the depleted region can also contribute. Both mechanisms increase with temperature because intrinsic carrier density and thermal generation rise strongly.',
  [['Thermally generated minority carriers', 'thermal&minority|thermal&generat|minority&generat'], ['Sweep across depletion region or generation in it', 'depletion&field|depletion&sweep|depletion&generation|minority&drift'], ['Higher temperature increases leakage or generation', 'temperature&increas|temperature&rise|hotter&more']],
  { sources: ['apr26'] });

add('mos-surface', 'NMOS surface regimes',
  'Describe accumulation, depletion, and strong inversion under the gate of an NMOS transistor with a p-type body.',
  'Below flat-band, the gate attracts holes, so the surface accumulates majority carriers. Above flat-band, holes are repelled and ionized acceptors are exposed, producing depletion. Beyond threshold, electrons form a strong inversion channel at the oxide–silicon interface.',
  [['Accumulation attracts majority holes', 'accumulat&hole|negative&attract&hole'], ['Depletion repels holes and exposes acceptors', 'deplet&repel&hole|deplet&acceptor|deplet&push&hole|deplet&hole&away'], ['Strong inversion makes an electron channel', 'inversion&electron|electron&channel|threshold&electron']],
  { sources: ['qa'] });
add('mos-body-bias', 'NMOS bulk bias',
  'Why is an NMOS bulk normally at or below both its source and drain potentials?',
  'The bulk is p-type and the source and drain are n-type. Their parasitic p–n diodes have the bulk as anode. Keeping bulk voltage at or below the terminal voltages keeps the junctions unbiased or reverse biased and prevents large forward diode currents.',
  [['Parasitic body junctions or diodes', 'parasitic&diode|body diode|bulk&junction'], ['Prevents forward bias of both junctions', 'reverse bias|prevent&forward|avoid&conduct|unbiased']]);
add('mos-output', 'Output curves and pinch-off',
  'Sketch or describe an NMOS family of ID versus VDS curves. Label the linear region, saturation, and pinch-off; explain whether current still flows.',
  'For each VGS > VTH, ID initially increases roughly linearly with VDS. At VDS = VGS − VTH the inversion charge vanishes at the drain end, so the channel pinches off there and the curve enters saturation. Current still flows: carriers cross the pinch-off region under the lateral electric field.',
  [['Linear region at small VDS', 'linear&small|ohmic|triode|linear&low|linear&initial'], ['Pinch-off at VDS = VGS − VTH', 'vds=vgs-vth|vds=vgs-vt|vds=vov|pinch off&overdrive'], ['Pinch-off occurs at drain end, rate saturates', 'drain end|near&drain|drain&pinch'], ['Current still flows', 'still&flow|continues&flow|nonzero&current|carrier&swept', 'current stops|no current flows']],
  { sketch: true });
add('mos-clm-case', 'NMOS deep in saturation',
  'An NMOS has VG = 1 V, VS = VB = 0 V, VD = 2 V, and VTH = 0.5 V. Identify its surface condition near the source and its operating region. What happens to ID when VD rises to 3 V?',
  'VGS = 1 V exceeds threshold, so the surface near the source is inverted. VDS = 2 V exceeds the 0.5 V overdrive, so the device is saturated. Real drain current typically increases slightly at 3 V because channel-length modulation shortens the effective channel.',
  [['Inversion because VGS exceeds threshold', 'inversion|inverted|vgs>vth'], ['Saturation because VDS exceeds 0.5 V overdrive', 'saturat&0.5|saturat&overdrive|vds>vgs-vth'], ['Channel-length modulation increases ID', 'channel length modulation|shorter&channel|clm']],
  );
add('mos-threshold', 'MOS threshold voltage',
  'What is the MOSFET threshold voltage? Name the main quantities that determine it.',
  'Threshold voltage is the gate-to-source voltage marking strong inversion and formation of a conducting channel near the source. It depends on substrate doping, the gate-to-body work-function difference, oxide capacitance or thickness and oxide/interface charge, and the source-to-body bias via the body effect.',
  [['Gate-to-source voltage for strong inversion or channel formation', 'vgs&inversion|gate&strong inversion|gate&channel|vgs&channel'], ['Substrate doping', 'substrate&dop|body&dop|dop&concentrat|substrate&doping|substrate&dopant'], ['Oxide thickness, charge or capacitance', 'oxide&thick|oxide&capacit|oxide&charge|cox'], ['Work function and body effect', 'work function&body|gate material&bulk|work function&source bulk|gate material&substrate bias']],
  { sources: ['qa', 'jan22', 'apr26'] });
add('mos-drain-sweep', 'NMOS drain-voltage sweep',
  'For an NMOS with VG = 1 V, VS = VB = 0 V and VTH = 0.5 V, describe its state at VD = 0, at VD = 1 V, and as VD increases further.',
  'At VD = 0 V there is an inversion channel at zero VDS, so the device is on in the linear-region limit with zero drain current. At 1 V, VDS exceeds the 0.5 V overdrive and the device saturates. Further increases can raise ID by channel-length modulation and eventually cause reverse-junction breakdown.',
  [['Inverted channel with zero drain current at 0 V', 'linear&zero|inversion&zero|on&zero current|channel&no current'], ['Saturated at 1 V', 'saturat'], ['Channel-length modulation or eventual breakdown', 'channel length modulation|breakdown|clm']]);
add('mos-gate-sweep', 'NMOS gate-voltage sweep',
  'For an NMOS with VD = 1 V, VS = VB = 0 V and VTH = 0.5 V, describe the operating regions as VG rises from 0 to above 1.5 V.',
  'Below 0.5 V the device is in cutoff or weak inversion with subthreshold current. From about 0.5 V to 1.5 V it is on and saturated because the overdrive is at most 1 V. Above 1.5 V the overdrive exceeds VDS and it enters the linear region.',
  [['Cutoff or weak inversion below threshold', 'cutoff|cut off|weak inversion|subthreshold'], ['Saturation between thresholds', 'saturat&0.5|saturat&1.5|saturat&overdrive'], ['Linear above 1.5 V', 'linear&1.5|triode&1.5|linear&above|ohmic&1.5']]);
add('mos-linear-model', 'Limits of the linear-current model',
  'For which biases does ID = μCox(W/L)[(VGS − VTH)VDS − VDS²/2] apply to an NMOS? Which models apply outside that range?',
  'It is the long-channel linear/triode model for VGS > VTH and 0 ≤ VDS < VGS − VTH. At higher VDS use the saturation model, optionally including channel-length modulation. Below threshold use an exponential subthreshold model, or approximate cutoff with zero current.',
  [['VGS above threshold', 'vgs>vth|vgs>vt|above&threshold|gate&above'], ['VDS below overdrive', 'vds<vgs-vth|vds<vgs-vt|vds<vov|vds&below&overdrive|vds&less&overdrive'], ['Saturation model outside linear drain bias', 'saturat'], ['Cutoff or subthreshold model below threshold', 'subthreshold|cutoff|cut off']]);
add('mos-region-from-diagram', 'NMOS bias-point classification',
  'An NMOS has VG = 0.7 V, VS = VB = 0 V, VD = 1 V and VTH = 0.5 V. Which region is it in, and why?',
  'The device is on because VGS = 0.7 V exceeds VTH. Its overdrive is 0.2 V. With VDS = 1 V > 0.2 V it is in saturation.',
  [['The gate overdrive is 0.2 V', '0.2|200 mv'], ['Saturation because VDS exceeds overdrive', 'saturat&exceed|saturat&greater|saturat&>|saturat&overdrive']]);
add('mos-nmos-structure', 'NMOS geometry and body diodes',
  'Sketch or describe the top view and cross-section of an NMOS. Label W and L and give the orientation of the source/body and drain/body diodes.',
  'An NMOS has n+ source and drain in a p-type body, with the gate over a thin oxide separating them. Length L runs along the current path from source to drain; width W is perpendicular to it. Both body diodes have their anodes at the p-body and their cathodes at the n+ terminals.',
  [['n+ source/drain in a p-type body and insulated gate', 'n+&p type&oxide|n type&p type&oxide|n+&p substrate&oxide'], ['L along the path and W perpendicular', 'length&width&perpendicular|l&w&perpendicular|length&width&across'], ['Body is the anode, source/drain the cathodes', 'body&anode&cathode|bulk&anode&cathode|p body&anode']],
  { sketch: true });
add('mos-negative-drain', 'NMOS with a negative drain',
  'For VG = 1.8 V, VS = VB = 0 V and VTH = 0.6 V, classify the NMOS at VD = 1 V. What happens once VD becomes sufficiently negative?',
  'At 1 V, VDS is below the gate overdrive of 1.2 V, so the device is in the linear region. With a negative drain the channel current reverses and the drain becomes the lower-potential channel terminal. At a sufficiently negative voltage, the p-body/n-drain diode is forward biased and conducts appreciably.',
  [['Linear region at 1 V with 1.2 V overdrive', 'linear&1.2|triode&1.2|ohmic&1.2'], ['Drain–body diode becomes forward biased', 'drain&diode&forward|body diode&conduct|bulk&diode&conduct']]);
add('mos-pmos-switch', 'PMOS high-side switch',
  'A high-side PMOS has source and body at the positive supply, drain going to the load, and its gate permanently grounded. How would you make it a controllable switch?',
  'Drive the gate: pull it near the source rail to turn the PMOS off (VSG ≈ 0); pull it sufficiently below the source to turn it on (VSG > |VTH|). A permanently grounded gate holds it on if the supply-to-gate difference exceeds threshold.',
  [['Gate is driven instead of permanently grounded', 'drive&gate|switch&gate|gate&control|variable&gate'], ['Gate near source turns it off', 'gate&source&off|vsg=0|gate&supply&off'], ['Gate below source turns it on', 'gate&below&on|pull&low&on|vsg>|negative&on|ground&on']]);
add('mos-pmos-sweep', 'PMOS surface regimes',
  'For a PMOS with VS = VD = VB = 0 V and |VTH| = 0.5 V, describe the surface as VG decreases from +1 V to −1 V. When does a channel form?',
  'The n-type body accumulates electrons at sufficiently positive VG. As VG falls below flat-band, electrons are depleted and holes increase near the interface. A p-channel forms in strong inversion when VSG exceeds 0.5 V, i.e. VG is below −0.5 V under these conditions.',
  [['Electron accumulation for positive gate bias', 'accumulat&electron|positive&attract&electron'], ['Electron depletion as the gate voltage falls', 'deplet&electron|deplet&majority'], ['Hole inversion below −0.5 V', 'hole&-0.5|p channel&-0.5|inversion&-0.5|inversion&vsg']],
  );
add('mos-current-calc', 'Calculate an NMOS drain current',
  'An NMOS has Cox = 10 fF/µm², W = 1 µm, L = 0.1 µm, VTH = 0.5 V, VGS = 0.8 V, VDS = 0.2 V, VBS = 0 and μn = 1400 cm²/(V·s). Find its region and ideal drain current.',
  'VOV = 0.3 V, so 0.2 V < VOV and the device is in the linear region. μn = 0.14 m²/(V·s), Cox = 0.01 F/m², and W/L = 10. ID = μn Cox(W/L)[0.3 × 0.2 − 0.2²/2] = 0.00056 A = 560 µA.',
  [['Linear region, since 0.2 V < 0.3 V', 'linear&0.3|triode&0.3|ohmic&0.3'], ['Ideal drain current of 560 µA', '560 ua|560 microamp|0.56 ma|0.00056 a|5.6e-4 a|5.6*10^-4 a']],
  );
add('mos-saturation-model', 'Limits of the saturation model',
  'Why does ID = ½μCox(W/L)(VGS − VTH)² become inaccurate deeper into saturation or when VGS enters subthreshold?',
  'Channel-length modulation increases ID above the ideal flat saturation curve as VDS rises. Short-channel effects can also matter. Below threshold, weak-inversion current is governed by diffusion and varies approximately exponentially with VGS; the strong-inversion square law is invalid there.',
  [['Channel-length modulation in deeper saturation', 'channel length modulation|clm|effective channel&short', 'independent of vds in reality'], ['Exponential subthreshold diffusion current', 'subthreshold&exponent|weak inversion&exponent|below threshold&exponent|subthreshold&diffus']],
  { sources: ['jan22', 'apr26'] });
add('mos-exam-bias', 'Classify the January 2022 NMOS',
  'An NMOS has VTH = 0.5 V, VS = VB = 0 V, VG = 0.7 V, and VD = 0.3 V. Find its operating region and explain.',
  'The gate overdrive is 0.7 − 0.5 = 0.2 V, so the channel is on. VDS = 0.3 V > 0.2 V, placing the device in saturation.',
  [['Gate overdrive of 0.2 V', '0.2|200 mv'], ['Saturation since VDS exceeds the overdrive', 'saturat&0.3|saturat&overdrive|saturat&exceed|saturat&greater|saturat&>']],
  { sources: ['jan22'] });
add('mos-parasitic-cap', 'NMOS parasitic capacitances',
  'Identify NMOS parasitic capacitances in cross-section. Which change as the drain voltage changes?',
  'Label Cgs, Cgd and Cgb across the oxide and at gate overlaps, and Cdb/Csb across the drain/body and source/body junctions. Cdb decreases with increasing reverse bias. Intrinsic Cgd changes as channel charge redistributes and becomes small in saturation; its overlap component remains approximately constant.',
  [['Gate and junction capacitances identified', 'cgs&cgd&cdb|gate&drain&source&capacit&junction'], ['Cdb depends on drain junction reverse bias', 'cdb&voltage|cdb&reverse|drain body&depletion|drain bulk&reverse'], ['Intrinsic Cgd changes with the region of operation', 'cgd&channel|cgd&saturation|cgd&pinch']],
  { sources: ['jan26'], sketch: true });
add('mos-bias-examples', 'Choose NMOS terminal voltages',
  'An enhancement NMOS has VTH = 0.5 V. Give a set of G, B, D, and S voltages for strong-inversion saturation and a second set for accumulation. Explain.',
  'For saturation, for example use VS = VB = 0 V, VG = 1 V, VD = 1 V. Then VGS is above threshold and VDS ≥ 0.5 V. For accumulation, use VS = VB = VD = 0 V and sufficiently negative VG, e.g. −1 V, so the p-type surface accumulates holes.',
  [['Strong inversion for VGS > 0.5 V', 'vgs>0.5|gate&1 v|vg=1|vgs&above&threshold'], ['Drain bias at or above overdrive', 'vds>=vov|vds>=vgs-vth|vds&overdrive|vd=1|drain&1 v'], ['Accumulation with a negative gate relative to body', 'accumulat&negativ|accumulat&-1|gate&negative|vg=-1']],
  { sources: ['jan26'], numeric: 'nmos-both' });
add('mos-linear-example', 'Bias an NMOS in its linear region',
  'Choose source, body, gate, and drain voltages that put an NMOS with VTH = 0.6 V in the linear region. Explain with the bias inequalities.',
  'For example use VS = VB = 0 V, VG = 1.2 V, VD = 0.2 V. Then VGS = 1.2 V is above threshold and 0 < VDS = 0.2 V < VGS − VTH = 0.6 V. Many other choices work.',
  [['Gate overdrive is positive', 'vgs>vth|vgs>0.6|above&threshold'], ['Drain bias is positive and below the overdrive', 'vds<vgs-vth|vds<vov|vds&less&overdrive|vds&below&overdrive'], ['A consistent concrete four-terminal example', '']],
  { sources: ['apr26'], numeric: 'nmos-linear' });
add('mos-pmos-diodes', 'PMOS cross-section and parasitic diodes',
  'Sketch or describe a PMOS cross-section and give the orientation of its parasitic body diodes.',
  'The p+ source and drain are in an n-well with an insulated gate over the channel. The p+ terminals are the diode anodes and the n-well/body is the common cathode. Keeping the well near the most positive terminal potential avoids forward bias.',
  [['p+ source/drain in an n-well with an insulated gate', 'p+&n well&gate|p type&n well&oxide|p+&n type&oxide'], ['p+ terminals are anodes and n-well is cathode', 'source&drain&anode&cathode|p+&anode&cathode|well&cathode']],
  { sources: ['oct26'], sketch: true });
add('mos-pmos-exam', 'PMOS drain-voltage sweep',
  'A PMOS has |VTH| = 0.5 V, VS = VB = 1 V and VG = 0 V. What is its region at VD = 0 V, its surface state at VD = 1 V, and what changes when VD rises further?',
  'At VD = 0 V, VSG = VSD = 1 V and the overdrive is 0.5 V, so the PMOS is saturated. At VD = VS = 1 V it has a strong hole inversion channel and zero channel current. As VD rises above the well potential, source/drain roles reverse for channel conduction, and the drain–well diode becomes forward biased and conducts appreciably once the difference is large enough.',
  [['Saturation at VD = 0 V', 'saturat'], ['Strong inversion at equal source and drain voltage', 'strong inversion|hole&channel|p channel&zero'], ['Drain–well diode becomes forward biased above the well', 'drain&diode&forward|well&diode&conduct|body diode&forward']],
  { sources: ['oct26'] });

add('fab-defects', 'Where fabrication defects arise',
  'Give examples of wafer or device defects and identify manufacturing stages where they can arise.',
  'Crystal growth can introduce vacancies, interstitials, impurities, and dislocations. Wafer processing can add contamination, mask misalignment, deposition defects, or implantation damage. Dicing and packaging can introduce mechanical defects.',
  [['Crystal-growth defect or impurity', 'vacanc|interstitial|dislocation|crystal&impurit'], ['Processing defect such as contamination or misalignment', 'contaminat|misalign|mask&defect|implant&damage|particle'], ['Identifies when defects can arise', 'growth|processing|packag|implant|lithograph|deposition']]);
add('fab-doping', 'Doping methods and process controls',
  'What processes set local p- and n-type doping? Explain either thermal diffusion or implantation with its major process controls. If discussing implantation, include dose and depth.',
  'Thermal diffusion uses a surface dopant source; temperature and time control penetration, and the surface supply sets the dose. Ion implantation accelerates a chosen dopant species into exposed regions. Dose sets the number of dopants per area, energy largely sets depth, and a later anneal activates dopants and repairs damage.',
  [['Diffusion and implantation are the two main methods', 'diffus&implant'], ['Dopant concentration is controlled by dose or source concentration', 'dose|fluence|surface&concentrat|surface&source'], ['Depth set by implant energy or diffusion time and temperature', 'energy&depth|energy&penetrat|accelerat&voltage|temperature&time']],
  { sources: ['qa', 'jan26'] });
add('fab-finfet', 'Why FinFETs replaced planar channels',
  'Why use a FinFET instead of a scaled planar MOSFET? Explain what the wrap-around gate changes.',
  'A FinFET forms the channel in a thin raised fin with the gate controlling multiple sides. Stronger electrostatic control suppresses drain-induced barrier lowering and other short-channel effects, giving lower off-state leakage and permitting shorter channels at useful performance.',
  [['Gate controls multiple sides of a fin', 'gate&wrap|gate&three sides|gate&multiple sides|gate&sidewalls|gate&side walls|gate&surround'], ['Stronger electrostatic control', 'better&control|electrostatic|gate&strong&control'], ['Suppresses short-channel effects and off-state leakage', 'short channel&leak|dibl&leak|off state&leak|reduc&leak']],
  { sources: ['qa', 'jan22', 'jan26', 'apr26'] });
add('fab-silicon', 'Why silicon dominates IC fabrication',
  'Give the key material and manufacturing properties that make silicon the mainstream choice for integrated circuits.',
  'Silicon is abundant and comparatively inexpensive, can be grown into large high-purity single-crystal wafers, forms a high-quality insulating native SiO₂, can be reliably doped, and has good thermal and electrical properties and a mature CMOS manufacturing ecosystem.',
  [['High-quality native SiO₂', 'sio2|native oxide|silicon dioxide'], ['Abundance, cost, or large high-quality wafers', 'abundan|inexpens|cheap|cost|large&wafer'], ['Doping, manufacturability, or useful device properties', 'dop|thermal|cmos|mature|leak|band gap']],
  { sources: ['qa', 'jan22', 'apr26'] });
add('fab-defect-effects', 'What an electrical defect changes',
  'Why are crystal defects a problem? Give a concrete example for a MOS transistor, diode, or passive component.',
  'Defects can form trap and recombination states or act as scattering centers. For example, depletion-region traps can increase a diode’s reverse leakage; oxide/interface traps can shift MOS threshold and degrade mobility.',
  [['Trap, recombination, or scattering mechanism', 'trap|recombin|scatter|defect state'], ['A concrete electrical device effect', 'diode&leak|mos&threshold|mos&mobility|resistor&resistance|junction&leak|threshold&shift']]);
add('fab-masks', 'Mask count across process nodes',
  'How does the required mask count generally change at advanced CMOS nodes, and why? What might EUV change?',
  'Advanced nodes often use more masks because dense designs need more interconnect and process layers, and some fine patterns require multiple patterning. EUV can replace several exposures on some layers, so the exact count depends on the process and product.',
  [['Mask count often increases', 'more&mask|increas|higher&mask|grow'], ['More process layers or multiple patterning', 'more&layer|interconnect|multiple pattern|multi pattern|multipattern|double pattern']],
  );
add('fab-leakage', 'Drain–source leakage in scaled ICs',
  'Why can off-state drain–source leakage increase when a MOSFET is shortened? Name approaches that reduce it.',
  'A short gate leaves the source barrier more exposed to the drain field, causing DIBL, threshold roll-off, and higher subthreshold current. FinFETs, gate-all-around structures, fully depleted SOI, or suitable halo implants and junction profiles improve control.',
  [['Drain field weakens the source barrier', 'dibl|drain&barrier|punch through|drain&depletion|short channel&control'], ['Leakage mechanism or threshold reduction', 'subthreshold|threshold&roll|threshold&lower|barrier&leak'], ['Engineering approach', 'finfet|gate all around|fdsoi|fully depleted|halo implant|gaa']]);
add('fab-steps', 'Process steps and their purposes',
  'Name five IC wafer-processing steps and explain what each one does.',
  'Lithography defines a pattern in resist; etching removes exposed material; oxidation grows an oxide; deposition adds a film; implantation or diffusion changes local conductivity. CMP planarizes the surface, and annealing activates dopants or repairs damage.',
  [['Lithography defines a pattern', 'lithograph&pattern|lithograph&resist'], ['Etching removes material', 'etch&remov|etch&pattern'], ['Deposition adds a film', 'deposit&film|deposit&layer'], ['Oxidation grows oxide or CMP planarizes', 'oxidat&grow|oxidat&oxide|cmp&planar|polish&flat'], ['Doping changes conductivity or annealing activates dopants', 'implant&dop|implant&conduct|diffus&dop|dop&conduct|anneal&activat']]);
add('fab-wafer', 'Making a silicon wafer',
  'Outline the main stages in producing a high-purity single-crystal silicon wafer.',
  'Purify silicon to electronic grade, grow a single-crystal ingot (often by Czochralski pulling), and slice it into wafers. Lap or grind, chemically polish and clean the wafers to obtain a flat, low-defect surface.',
  [['Purify silicon', 'purif|electronic grade|high purity'], ['Grow a single-crystal ingot', 'ingot&grow|czochralski|crystal&pull|boule'], ['Slice and polish or finish', 'slic&polish|cut&polish|wafer&lap|slic&grind']]);
add('fab-local-doping', 'Why doping is performed locally',
  'Why selectively dope different regions of the wafer? Give examples of structures enabled by local doping.',
  'Selective doping establishes local carrier type and concentration. It defines wells, source and drain diffusions, p–n junctions, body contacts, threshold-adjust regions, and some resistors while keeping neighboring regions at different concentrations.',
  [['Control carrier type or concentration locally', 'carrier&type|carrier&concentrat|p type&n type|local&conductiv'], ['Examples of device regions', 'well|source&drain|pn junction|p n junction|resistor|body contact|threshold adjust']]);
add('fab-tsv', 'TSVs and FinFETs',
  'Explain how through-silicon vias and FinFETs help miniaturization at different scales.',
  'A TSV is a vertical electrical connection through a silicon die or wafer. It enables stacked dies with a smaller package footprint and short interconnects. A FinFET wraps its gate around the fin to improve gate electrostatics and curb leakage as individual devices shrink.',
  [['TSV makes a through-die vertical connection', 'vertical&silicon|vertical&electrical|through&die|through&wafer'], ['Enables stacked dies or 3D integration', 'stack|3d integration|vertical&stack'], ['FinFET improves gate control or limits leakage', 'finfet&control|finfet&leak|gate&wrap']]);
add('fab-purity', 'Wafer purity and intentional doping',
  'Why must starting wafers be very pure even though dopants are deliberately added later?',
  'An uncontrolled impurity can unintentionally compensate doping, change conductivity, introduce deep traps, reduce lifetime, increase leakage, or lower yield. A high-purity starting wafer lets process engineers set and reproduce the intended concentration and device properties.',
  [['Uncontrolled impurities change electrical properties', 'impurit&conduct|impurit&trap|impurit&leak|impurit&lifetime|unintentional&dop|contamin&electrical'], ['Purity makes intentional doping or device behavior reproducible', 'control&dop|reproduc|predict|precis&concentrat|control&propert']]);
add('fab-crystal', 'Why single-crystal silicon?',
  'Why does standard CMOS start with a single-crystal semiconductor wafer?',
  'A continuous crystal lattice provides predictable band and carrier-transport properties. Grain boundaries and disorder introduce traps, recombination centers, and scattering, causing variations in mobility, leakage, and threshold. Large single-crystal wafers enable uniform, reproducible devices.',
  [['Uniform lattice gives predictable devices or transport', 'uniform|predict|reproduc|periodic&lattice|regular&lattice'], ['Grain boundaries or disorder cause electrical defects', 'grain&trap|grain&scatter|boundary&recombin|disorder&trap|disorder&scatter|grain&leak']],
  { sources: ['qa', 'jan26', 'oct26'] });
add('fab-prevention', 'Preventing fabrication defects',
  'How are additional defects prevented during IC fabrication? Consider both environment and process control.',
  'Cleanrooms with filtered air, wafer cleaning, controlled chemicals and handling limit particles and contaminants. Control of temperature, humidity, vibrations, overlay and tool conditions prevents process variations. In-process metrology detects drift so it can be corrected early.',
  [['Cleanroom controls particles or contamination', 'cleanroom|filter&air|particle&control|wafer&clean'], ['Specific environmental or tool control', 'temperature|humidity|vibration|overlay|handling|metrolog|tool&control']]);
add('fab-lithography', 'Photolithography in CMOS',
  'Describe photolithography, its purpose, and important challenges as CMOS features shrink.',
  'Coat the wafer with photoresist, align a mask or reticle, expose it, and develop the resist. Transfer the resulting pattern by etching, implantation, or another process. Small features make resolution, overlay, focus and process variation harder to control.',
  [['Photoresist coats wafer', 'resist&coat|resist&appl|resist&spin'], ['Aligned mask or reticle and exposure', 'mask&expos|reticle&expos|mask&light|reticle&light'], ['Develop and transfer the pattern', 'develop&pattern|develop&etch|develop&transfer'], ['Resolution, overlay, focus or small-feature challenge', 'resolut|overlay|alignment&challeng|focus|diffraction|line edge|multipattern']],
  { sources: ['qa', 'apr26'] });
add('fab-cleanroom', 'Cleanrooms',
  'What does a cleanroom control, and why is it required for IC fabrication?',
  'A cleanroom uses filtered airflow and clean protocols to limit particle and chemical contamination, often with regulated temperature, humidity, and vibration. Particles comparable to feature sizes can create opens, shorts, or pattern defects and reduce yield.',
  [['Filtered air or particle control', 'filter|particle&control|low&particle|particle&contamin'], ['Contamination can damage fine structures or yield', 'particle&defect|contamin&yield|short|open circuit|feature&size']],
  );
add('fab-cost', 'What drives IC cost?',
  'Identify the main contributors to IC manufacturing cost per working chip.',
  'Wafer processing and mask/tooling costs, die area and good-die yield, and assembly, packaging, and test determine cost per shippable chip. Design and mask costs are amortized over volume.',
  [['Wafer, process, or mask cost', 'wafer|mask|tooling|process&cost'], ['Die area and yield', 'area&yield|die size&yield|good die'], ['Packaging or test cost', 'packag|test|assembly']]);
add('fab-scaling', 'Why scale integrated circuits?',
  'Why do manufacturers shrink IC feature sizes?',
  'Smaller devices increase transistor density and functionality per die area. Shorter distances and lower capacitance can improve speed and energy per operation, and smaller dies can reduce cost per function when yield and process costs allow.',
  [['More devices per unit area', 'density|more&smaller area|transistor&per area|more&same area|more&chip'], ['Performance, energy, or cost benefit', 'speed|faster|energy|power|cost']],
  );
add('fab-scaling-limits', 'Scaling limits, threshold, and leakage',
  'Describe the main difficulties in CMOS scaling, including threshold voltage, drain leakage, gate leakage, and interconnects.',
  'Short channels weaken gate control and may lower threshold via roll-off and DIBL; variation and narrow-width effects can change threshold. Subthreshold leakage rises. Thinner oxide permits more direct gate tunneling unless a high-κ stack is used. Narrower wires have larger resistance, worsening RC delay and reliability; velocity saturation also limits current.',
  [['Short-channel effects alter threshold and drain leakage', 'short channel&leak|dibl&leak|roll off&leak|barrier&leak'], ['Thinner oxide increases tunneling or gate leakage', 'oxide&tunnel|thin&gate&leak|dielectric&tunnel'], ['Narrower interconnects increase resistance or RC delay', 'wire&resist|interconnect&rc|interconnect&resist|interconnect&delay']],
  { sources: ['qa', 'oct26'] });
add('fab-etching', 'A practical etching example',
  'Give a specific IC etching example. Identify the layer being removed and the purpose of that etch.',
  'Examples include etching an interlayer oxide to open contact holes to source/drain regions, etching polysilicon to define a gate, or etching silicon to form shallow isolation trenches. A lithographic resist or hard mask selects the exposed regions.',
  [['An etched layer connected to a purpose', 'oxide&contact|oxide&via|polysilicon&gate|poly&gate|silicon&trench|metal&interconnect|dielectric&via|dielectric&contact']],
  { sources: ['jan22'] });
add('fab-layers', 'Processes that form layers',
  'List several IC processes that form new layers and explain one of them in detail.',
  'Thermal oxidation grows SiO₂ by reacting exposed silicon with oxygen or steam. CVD deposits a film from gaseous reactants; PVD physically deposits material; ALD deposits films from self-limiting surface reactions; epitaxy grows a crystalline layer. Electroplating can fill copper interconnect structures.',
  [['At least two layer-forming processes', 'oxidat&deposit|oxidat&cvd|oxidat&ald|cvd&pvd|cvd&ald|cvd&epitax|pvd&ald|sputter&oxidat|oxidat&epitax|pvd&epitax|deposit&epitax'], ['Physical or chemical mechanism of a named method', 'oxidat&oxygen|oxidat&steam|cvd&gas|cvd&chemical|ald&self limiting|pvd&sputter|pvd&evaporat|epitax&crystal|electroplat&copper']],
  { sources: ['oct26'] });
add('fab-alternatives', 'A material for applications beyond silicon',
  'Give an example of a semiconductor other than silicon and a device for which it has a specific advantage. Explain the material property involved.',
  'GaAs or GaN can be used in optoelectronics because a direct gap permits efficient light emission. GaN or SiC can be used for high-voltage power devices because a wide gap and high critical field allow high breakdown voltage. GaAs high electron mobility is also useful in some RF circuits.',
  [['A material and device pairing', 'gaas&laser|gaas&led|gaas&rf|gaas&microwave|gan&led|gan&power|sic&power|gallium arsenide&laser|gallium nitride&led|silicon carbide&power|inp&laser'], ['Relevant material advantage', 'direct&gap|electron&mobil|critical&field|wide&gap|breakdown|efficient&emission']],
  { sources: ['apr26'] });

export const questions = bank;
