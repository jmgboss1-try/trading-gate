// 가짜 가격으로 RSI를 계산해 과매수/과매도 구간을 출력
const { rsi } = require('./rsi');

let p = 100;
let seed = 42;
const closes = Array.from({ length: 80 }, (_, i) => {
  seed = (seed * 16807) % 2147483647;
  const drift = i < 40 ? 0.006 : -0.008; // 앞은 상승, 뒤는 하락
  p *= 1 + drift + ((seed / 2147483647) - 0.5) * 0.03;
  return p;
});

const r = rsi(closes, 14);
for (let i = 14; i < closes.length; i++) {
  const v = r[i];
  const zone = v >= 70 ? '과매수 ▲' : v <= 30 ? '과매도 ▼' : '';
  const bar = '█'.repeat(Math.round(v / 5));
  console.log(`${String(i).padStart(3)}  ${closes[i].toFixed(2).padStart(7)}  ${v.toFixed(1).padStart(5)} ${bar} ${zone}`);
}
