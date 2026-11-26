// TradingView ta.rsi와 같은 계산: 상승폭/하락폭을 Wilder 방식(RMA)으로 평활
// RMA: 첫 값은 단순평균(SMA), 이후 prev + (x - prev) / len

function rma(values, len) {
  const out = new Array(values.length).fill(NaN);
  let sum = 0;
  let prev = NaN;
  for (let i = 0; i < values.length; i++) {
    const x = values[i];
    if (Number.isNaN(x)) continue;
    if (Number.isNaN(prev)) {
      sum += x;
      // 유효한 값이 len개 모였을 때 첫 SMA
      const count = i - values.findIndex((v) => !Number.isNaN(v)) + 1;
      if (count === len) {
        prev = sum / len;
        out[i] = prev;
      }
    } else {
      prev = prev + (x - prev) / len;
      out[i] = prev;
    }
  }
  return out;
}

function rsi(closes, len = 14) {
  const up = [NaN];
  const down = [NaN];
  for (let i = 1; i < closes.length; i++) {
    const ch = closes[i] - closes[i - 1];
    up.push(Math.max(ch, 0));
    down.push(Math.max(-ch, 0));
  }
  const u = rma(up, len);
  const d = rma(down, len);
  return closes.map((_, i) => {
    if (Number.isNaN(u[i]) || Number.isNaN(d[i])) return NaN;
    if (d[i] === 0) return 100;
    if (u[i] === 0) return 0;
    return 100 - 100 / (1 + u[i] / d[i]);
  });
}

module.exports = { rma, rsi };
