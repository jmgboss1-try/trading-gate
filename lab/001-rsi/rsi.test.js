const test = require('node:test');
const assert = require('node:assert/strict');
const { rma, rsi } = require('./rsi');

test('rma: 첫 값은 SMA, 이후 Wilder 평활', () => {
  const out = rma([NaN, 2, 4, 6], 2);
  assert.ok(Number.isNaN(out[1]));
  assert.equal(out[2], 3); // (2+4)/2
  assert.equal(out[3], 4.5); // 3 + (6-3)/2
});

test('rsi: 계속 오르면 100, 계속 내리면 0', () => {
  const upOnly = Array.from({ length: 30 }, (_, i) => 100 + i);
  const downOnly = Array.from({ length: 30 }, (_, i) => 100 - i);
  assert.equal(rsi(upOnly).at(-1), 100);
  assert.equal(rsi(downOnly).at(-1), 0);
});

test('rsi: 기간 2 손계산과 일치', () => {
  // 변화: +2, -1, +3  → up [2,0,3], down [0,1,0]
  // i=2: up=1, down=0.5 → rs=2 → 66.666…
  // i=3: up=1+(3-1)/2=2, down=0.5+(0-0.5)/2=0.25 → rs=8 → 88.888…
  const r = rsi([10, 12, 11, 14], 2);
  assert.ok(Number.isNaN(r[1]));
  assert.ok(Math.abs(r[2] - 200 / 3) < 1e-9);
  assert.ok(Math.abs(r[3] - 800 / 9) < 1e-9);
});

test('rsi: 값은 항상 0~100', () => {
  let p = 100;
  let seed = 7;
  const closes = Array.from({ length: 500 }, () => {
    seed = (seed * 16807) % 2147483647;
    p *= 1 + ((seed / 2147483647) - 0.5) * 0.04;
    return p;
  });
  for (const v of rsi(closes).slice(14)) assert.ok(v >= 0 && v <= 100);
});
