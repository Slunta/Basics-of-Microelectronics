const superscripts = {
  '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5',
  '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+',
};
const subscripts = { '₀': '0', '₁': '1', '₂': '2', 'ₙ': 'n', 'ₚ': 'p', 'ᵢ': 'i' };

function normalize(value) {
  return String(value).toLowerCase()
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, (digits) => '^' + [...digits].map((c) => superscripts[c]).join(''))
    .replace(/[₀₁₂ₙₚᵢ]/g, (c) => subscripts[c])
    .normalize('NFKD').replace(/\p{Diacritic}/gu, '')
    .replace(/[−–—]/g, '-').replace(/[μµ]/g, 'u').replace(/σ/g, 'sigma').replace(/√/g, 'sqrt')
    .replace(/≥/g, '>=').replace(/≤/g, '<=').replace(/[×·]/g, '*')
    .replace(/\b([vncip])_([a-z]{1,3})\b/g, '$1$2')
    .replace(/(\d),(\d)/g, '$1.$2')
    .replace(/\b(\d+(?:\.\d+)?)\s*(mv|ua|ma|microamps?|volts?)\b/g, '$1 $2')
    .replace(/(?<=[a-z])-(?=[a-z])(?!vth\b|vt\b)/g, ' ')
    .replace(/\b(vgs|vsg|vds|vsd|vbs|vth|vov|vg|vb|vd|vs|vt)\s+(?=[<>=])/g, '$1')
    .replace(/\s*([<>=^/*])\s*/g, '$1')
    .replace(/\s*-\s*(?=vth\b|vt\b)/g, '-')
    .replace(/[\s\u00a0]+/g, ' ').trim();
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const compiled = new Map();
function patternFor(term) {
  if (!compiled.has(term)) {
    const normalized = normalize(term);
    const startsWord = /^[a-z0-9]/.test(normalized);
    const endsNumber = /\d$/.test(normalized);
    const endsWord = /[a-z]$/.test(normalized);
    const lastWord = normalized.match(/[a-z]+$/)?.[0] ?? '';
    const prefix = startsWord ? '(?<![a-z0-9.])' : '';
    let suffix = '';
    if (endsNumber) suffix = '(?![0-9]|\\.\\d)';
    if (endsWord && lastWord.length < 4) {
      suffix = /\d [a-z]+$/.test(normalized) ? '(?![a-z0-9])' : '(?:s|es)?(?![a-z0-9])';
    }
    const expression = escapeRegex(normalized).replace(/ /g, '\\s+');
    compiled.set(term, new RegExp(prefix + expression + suffix, 'g'));
  }
  return compiled.get(term);
}

function locations(text, term, allowNegated) {
  return [...text.matchAll(patternFor(term))].filter((match) => {
    if (allowNegated || /^(no|not|cannot|can not)\b/.test(term)) return true;
    const before = text.slice(0, match.index);
    return !/\b(?:not|never|neither|cannot|can't|doesn't|don't|isn't|aren't|no)\s+(?:(?:necessarily|actually|primarily|mainly|generally|normally|usually|a|an|in)\s+){0,3}$/.test(before);
  }).map((match) => match.index);
}

function matches(text, alternatives, { local = false, negated = false } = {}) {
  if (!alternatives) return false;
  const passages = local ? text.split(/(?<!\d)\.(?!\d)|[;!?]|,|\bwhereas\b|\bwhile\b/) : [text];
  return alternatives.split('|').some((alternative) => {
    const terms = alternative.split('&');
    return passages.some((passage) => {
      const positions = terms.map((term) => locations(passage, term, negated));
      return positions[0].some((anchor) => positions.every((set) =>
        set.some((index) => Math.abs(index - anchor) <= (local ? 75 : 280))));
    });
  });
}

function terminalSets(text) {
  text = text.replace(/\b((?:(?:vg|vd|vs|vb)\s*(?:=|,|and)\s*)+)(vg|vd|vs|vb)\s*=\s*(-?\d+(?:\.\d+)?)( ?(?:mv|v))?(?![\d.])/g,
    (_, preceding, last, value, unit = '') =>
      [...preceding.matchAll(/v[gdsb]/g)].map(([key]) => key + '=' + value + unit).concat(last + '=' + value + unit).join(' '));
  const name = '(gate|drain|source|bulk|body|vg|vd|vs|vb|g|d|s|b)';
  const named = new RegExp('(?<![a-z0-9])' + name + '\\s*(?:voltage\\s*)?(?:=|:|is|at|to)?\\s*(-?\\d+(?:\\.\\d+)?)(?: ?(mv|v|volts?))?(?![\\d]|\\.\\d)', 'g');
  const unitsFirst = new RegExp('(-?\\d+(?:\\.\\d+)?)\\s*(mv|v|volts?)\\s+(?:at|on|for|to)\\s+(?:the\\s+)?' + name + '(?![a-z])', 'g');
  const names = { gate: 'g', drain: 'd', source: 's', bulk: 'b', body: 'b', vg: 'g', vd: 'd', vs: 's', vb: 'b' };
  const sets = [];
  let set = {};
  const assignments = [
    ...[...text.matchAll(named)].map((hit) => [hit.index, hit[1], hit[2], hit[3]]),
    ...[...text.matchAll(unitsFirst)].map((hit) => [hit.index, hit[3], hit[1], hit[2]]),
  ].sort((a, b) => a[0] - b[0]);
  for (const [, terminal, value, unit] of assignments) {
    const key = names[terminal] ?? terminal;
    if (key in set) {
      if (Object.keys(set).length === 4) sets.push(set);
      set = {};
    }
    set[key] = Number(value) / (unit === 'mv' ? 1000 : 1);
  }
  if (Object.keys(set).length === 4) sets.push(set);
  return sets;
}

function numericEvidence(question, text) {
  if (!question.numeric) return {};
  const sets = terminalSets(text);
  const supported = sets.filter(({ b, s, d }) => Math.abs(b - s) < 1e-8 && d >= s);
  const epsilon = 1e-8;
  const threshold = question.numeric === 'nmos-linear' ? 0.6 : 0.5;
  const powered = supported.filter(({ g, s }) => g - s > threshold + epsilon);
  if (question.numeric === 'nmos-linear') {
    const candidate = powered.some(({ g, d, s }) => d - s > epsilon && d - s < g - s - threshold - epsilon);
    const evaluable = supported.length > 0;
    return {
      0: evaluable ? powered.length > 0 : undefined,
      1: evaluable ? candidate : undefined,
      2: candidate,
      conflict: evaluable && !candidate,
    };
  }
  const saturated = powered.some(({ g, d, s }) => d - s >= g - s - threshold - epsilon);
  const accumulation = supported.some(({ g, b }) => g < b - epsilon);
  return {
    0: supported.length ? powered.length > 0 : undefined,
    1: powered.length ? saturated : undefined,
    2: supported.length > 1 || accumulation ? accumulation : undefined,
    conflict: supported.length > 1 && (!saturated || !accumulation),
  };
}

export function grade(question, response) {
  const text = normalize(response);
  if (!text) {
    return { status: 'blank', score: 0, criteria: question.criteria.map(({ label }) => ({ label, met: false })) };
  }
  const evidence = numericEvidence(question, text);
  const selectedChoice = text.match(/^(?:option\s+)?([a-e])[.)]?$/)?.[1];
  const criteria = question.criteria.map(({ label, matches: accepted, conflicts }, index) => {
    const conflict = matches(text, conflicts, { local: true });
    const matched = question.choice && selectedChoice
      ? question.choice === selectedChoice
      : evidence[index] ?? matches(text, accepted);
    const met = !conflict && matched;
    return { label, met, conflict };
  });
  const found = criteria.filter(({ met }) => met).length;
  const conflict = evidence.conflict || criteria.some((item) => item.conflict);
  const fraction = found / criteria.length;
  if (conflict) return { status: 'review', score: Math.min(fraction, 0.5), criteria };
  if (found === criteria.length) return { status: 'correct', score: 1, criteria };
  if (found) return { status: 'partial', score: fraction, criteria };
  return { status: 'review', score: 0, criteria };
}

export function shuffle(items, random = Math.random) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const other = Math.floor(random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}
