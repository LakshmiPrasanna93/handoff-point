const test = require('node:test');
const assert = require('node:assert');
const H = require('./engine.js');
const costs = { ai: 5, human: 80, wrong: 400 };

test('the same seed gives the same conversations', () => {
  assert.deepStrictEqual(H.sample(50, 1, 7), H.sample(50, 1, 7));
});
test('confidence stays between 0 and 1', () => {
  assert.ok(H.sample(2000, 1, 1).every((d) => d.conf >= 0 && d.conf <= 1));
});
test('counts add up at every threshold', () => {
  const data = H.sample(500, 1, 3);
  for (const p of H.sweep(data, costs)) assert.strictEqual(p.answered + p.handed, 500);
});
test('threshold 0 answers everything, above 1 answers nothing', () => {
  const data = H.sample(500, 1, 3);
  assert.strictEqual(H.at(0, data, costs).handed, 0);
  const none = H.at(1.01, data, costs);
  assert.strictEqual(none.answered, 0);
  assert.strictEqual(none.each, costs.ai + costs.human);
});
test('cost per conversation is worked out by hand correctly', () => {
  const data = [{ conf: 0.9, right: true }, { conf: 0.8, right: false }, { conf: 0.2, right: false }];
  assert.strictEqual(H.at(0.5, data, costs).each, (3 * 5 + 80 + 400) / 3);
});
test('with honest confidence, the best point is near the break-even formula', () => {
  const r = H.solve(costs, 1, 11);
  assert.strictEqual(H.breakEven(costs), 0.8);
  // The curve is flat near the bottom, so compare cost, not only position.
  const formula = H.at(0.8, r.data, costs).each;
  assert.ok(formula - r.best.each < 2, `${formula} vs ${r.best.each}`);
});
test('dearer mistakes push the handoff point up', () => {
  const a = H.solve({ ...costs, wrong: 150 }, 1, 5).best.threshold;
  const b = H.solve({ ...costs, wrong: 2000 }, 1, 5).best.threshold;
  assert.ok(b > a);
});
test('when a person costs more than a mistake, the agent answers everything', () => {
  assert.strictEqual(H.breakEven({ ai: 5, human: 80, wrong: 50 }), 0);
  assert.ok(H.solve({ ai: 5, human: 80, wrong: 50 }, 1, 5).best.share > 0.97);
});
test('honest confidence beats meaningless confidence', () => {
  assert.ok(H.solve(costs, 1, 9).best.each < H.solve(costs, 0, 9).best.each);
});
test('calibration is close to the line when honesty is 1', () => {
  for (const b of H.calibration(H.sample(20000, 1, 2))) if (b.n > 300) assert.ok(Math.abs(b.right - (b.from + 0.05)) < 0.08);
});
