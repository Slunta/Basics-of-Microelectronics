import assert from 'node:assert/strict';
import test from 'node:test';
import { grade } from '../dist/grading.mjs';
import { questions } from '../dist/questions.mjs';

const question = (id) => questions.find((entry) => entry.id === id);

test('every model answer satisfies its rubric', () => {
  for (const entry of questions) {
    assert.equal(grade(entry, entry.answer).status, 'correct', entry.id);
  }
});

test('the Traitorous Eight rubric distinguishes the roles of the companies', () => {
  const entry = question('history-eight');
  const correct = 'The eight engineers quit Shockley because they disagreed with his leadership and went on to establish Fairchild.';
  const wrong = 'Eight engineers quit Fairchild because they disagreed with the management. They founded Shockley Semiconductor Laboratory.';
  assert.equal(grade(entry, correct).status, 'correct');
  assert.equal(grade(entry, wrong).status, 'review');
});

test('common paraphrases for diffusion and doping are recognized', () => {
  const transport = 'Particles move in an electric field and that is called drift. That current scales with the carriers per cubic centimetre and how mobile they are. Diffusion is motion downhill in concentration and depends on the diffusivity.';
  const fermi = 'N-doped material starts closer to the conduction band. P-doped material starts closer to the valence band. Heating increases the number of intrinsic carriers and moves the Fermi level toward the intrinsic value.';
  assert.equal(grade(question('physics-transport'), transport).status, 'correct');
  assert.equal(grade(question('physics-fermi-temp'), fermi).status, 'correct');
});

test('any valid example can satisfy the numerical bias question', () => {
  const entry = question('mos-linear-example');
  assert.equal(grade(entry, 'Source = 0, bulk = 0, gate = 1.4 V, drain = 0.1 V.').status, 'correct');
  assert.notEqual(grade(entry, 'Source = 0, bulk = 0, gate = 1.4 V, drain = 1.0 V.').status, 'correct');
});
