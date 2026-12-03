import assert from 'node:assert/strict';
import test from 'node:test';
import { grade } from '../dist/grading.mjs';
import { questions } from '../dist/questions.mjs';

const question = (id) => questions.find((entry) => entry.id === id);

test('all numbered source prompts have distinct entries and retain their references', () => {
  const counts = { qa: 68, jan22: 13, jan26: 11, apr26: 13, oct26: 11 };
  const sourceRefs = new Set(questions.map((entry) => [entry.sources[0], entry.topic, entry.ref].join('/')));
  assert.equal(questions.length, sourceRefs.size);
  assert.equal(questions.length, new Set(questions.map((entry) => entry.id)).size);
  for (const [source, count] of Object.entries(counts)) {
    assert.equal(questions.filter((entry) => entry.sources.includes(source)).length, count);
  }
});

test('the January NMOS prompt and the BOM Q&A bias diagram preserve the original question', () => {
  assert.equal(question('mos-parasitic-cap').prompt, 'Draw cross-section of a N-channel MOSFET and indicate the parasitic capacitances. Highlight the capacitances that change when drain voltage changes.');
  const bias = question('mos-region-from-diagram');
  assert.match(bias.promptImage.alt, /gate at 0\.8 V/);
  assert.equal(grade(bias, 'The overdrive is 0.3 V. VDS exceeds it, so the transistor is in saturation.').status, 'correct');
  assert.notEqual(grade(bias, 'The overdrive is 0.2 V. VDS exceeds it, so the transistor is in saturation.').status, 'correct');
});

test('the original multiple-choice question accepts the option letter or its text', () => {
  const multipleChoice = question('jan26-history-eight');
  assert.equal(grade(multipleChoice, 'd)').status, 'correct');
  assert.equal(grade(multipleChoice, 'A group of eight prominent researchers who left their employer to start their own company.').status, 'correct');
  assert.notEqual(grade(multipleChoice, 'e').status, 'correct');
});
