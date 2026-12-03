import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import test from 'node:test';
import { questions } from '../dist/questions.mjs';
import { studyFigures } from '../dist/study-figures.mjs';

test('every sketch prompt has a credited study image and all source figures are bundled', async () => {
  const expected = questions
    .filter((question) => question.sketch || /\b(?:sketch|draw)\b/i.test(question.prompt))
    .map((question) => question.studyFigureKey);
  assert.deepEqual(Object.keys(studyFigures).sort(), [...new Set(expected)].sort());

  const referenced = new Set();
  for (const [id, figures] of Object.entries(studyFigures)) {
    assert.ok(figures.length, id);
    for (const figure of figures) {
      assert.match(figure.src, /^figures\/[a-z0-9-]+\.webp$/);
      assert.ok(figure.alt && figure.note && figure.source, id);
      const asset = await readFile(new URL(`../dist/${figure.src}`, import.meta.url));
      assert.equal(asset.toString('ascii', 8, 12), 'WEBP');
      referenced.add(figure.src.slice('figures/'.length));
    }
  }
  for (const question of questions.filter((entry) => entry.promptImage)) {
    const { src, alt, width, height } = question.promptImage;
    assert.match(src, /^figures\/prompt-[a-z0-9-]+\.webp$/);
    assert.ok(alt && width > 0 && height > 0, question.id);
    const asset = await readFile(new URL(`../dist/${src}`, import.meta.url));
    assert.equal(asset.toString('ascii', 8, 12), 'WEBP');
    referenced.add(src.slice('figures/'.length));
  }
  const bundled = await readdir(new URL('../dist/figures/', import.meta.url));
  assert.deepEqual(bundled.sort(), [...referenced].sort());
});
