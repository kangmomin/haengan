// 절차적 표지 생성기 (목업 cover() 이식)
// 시드(보통 `제목|작가`)를 해시→PRNG로 결정적 SVG 표지를 만든다.
// 결정적이므로 서버는 시드만 저장하면 어디서든 동일 표지를 재현할 수 있다.

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(a: number): () => number {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const FILLS = ["#2E5247", "#2B3A55", "#3C5C49", "#243E30"];

/** 시드로 결정적 SVG 표지 문자열을 생성한다. */
export function cover(seed: string): string {
  const rnd = mulberry32(hash(seed || "행간"));
  const R = (a: number, b: number) => a + rnd() * (b - a);
  const RI = (a: number, b: number) => Math.floor(R(a, b + 1));
  const F1 = (n: number) => n.toFixed(1);

  let c1 = FILLS[RI(0, 3)];
  let c2: string;
  do {
    c2 = FILLS[RI(0, 3)];
  } while (c2 === c1);

  const style = RI(0, 5);
  let s = "";
  const disc = (x: number, y: number, r: number, c: string, o: number) =>
    `<circle class="riso" cx="${F1(x)}" cy="${F1(y)}" r="${F1(r)}" fill="${c}" opacity="${o.toFixed(2)}"/>`;

  if (style === 0) {
    // 천체
    const x = R(46, 66),
      y = R(28, 44),
      r = R(20, 27);
    s += disc(x, y, r, c1, R(0.6, 0.85)) + disc(x + R(6, 12), y - R(2, 8), r, c2, R(0.35, 0.5));
    s += `<line x1="14" y1="${F1(R(66, 76))}" x2="86" y2="${F1(R(66, 76))}" stroke="#1A1A1A" stroke-width="2" data-draw/>`;
    if (rnd() > 0.5)
      s += `<circle cx="${F1(R(22, 40))}" cy="${F1(R(55, 68))}" r="3.5" fill="#3C5C49"/>`;
  } else if (style === 1) {
    // 빗줄기
    s += disc(R(40, 60), R(38, 52), R(26, 32), c1, R(0.18, 0.28));
    let g = '<g stroke="#1A1A1A" stroke-width="1.5" data-draw>';
    const n = RI(4, 7),
      sl = R(14, 24);
    for (let i = 0; i < n; i++) {
      const x = 18 + i * (64 / (n - 1)) + R(-4, 4);
      g += `<line x1="${F1(x)}" y1="${F1(R(14, 22))}" x2="${F1(x - sl)}" y2="${F1(R(40, 48))}"/>`;
    }
    s += g + "</g>";
  } else if (style === 2) {
    // 물결
    const cx = R(42, 60),
      cy = R(42, 56);
    s += disc(cx - R(4, 10), cy - R(4, 10), R(9, 14), c1, R(0.5, 0.7));
    let g = '<g fill="none" stroke="#1A1A1A" stroke-width="1.4" data-draw>';
    const k = RI(3, 4);
    for (let i = 1; i <= k; i++) g += `<circle cx="${F1(cx)}" cy="${F1(cy)}" r="${F1(12 * i)}"/>`;
    s += g + "</g>";
  } else if (style === 3) {
    // 언덕
    s += disc(R(48, 66), R(26, 40), R(15, 20), c1, R(0.55, 0.78));
    let g = '<g fill="none" stroke="#1A1A1A" stroke-width="1.6" data-draw>';
    const k = RI(2, 3);
    for (let i = 0; i < k; i++) {
      const y = 58 + i * 9;
      g += `<path d="M12 ${F1(y)} Q${F1(R(36, 54))} ${F1(y - R(16, 26))} 88 ${F1(y)}"/>`;
    }
    s += g + "</g>";
  } else if (style === 4) {
    // 씨앗·점
    s += disc(R(42, 60), R(40, 54), R(20, 27), c1, R(0.5, 0.72));
    let g = `<g fill="${c2}">`;
    const n = RI(6, 10);
    for (let i = 0; i < n; i++)
      g += `<circle cx="${F1(R(16, 84))}" cy="${F1(R(16, 84))}" r="${F1(R(1.6, 3.2))}"/>`;
    s += g + "</g>";
  } else {
    // 획·붓질
    s += disc(R(44, 62), R(34, 48), R(16, 22), c1, R(0.5, 0.7));
    let g = '<g fill="none" stroke="#1A1A1A" stroke-linecap="round" data-draw>';
    const k = RI(2, 3);
    for (let i = 0; i < k; i++) {
      const y = 30 + i * 16;
      g += `<path d="M${F1(R(16, 26))} ${F1(y)} Q50 ${F1(y + R(-10, 10))} ${F1(R(74, 86))} ${F1(y + R(6, 16))}" stroke-width="${F1(R(2, 3.4))}"/>`;
    }
    s += g + "</g>";
  }

  return `<svg viewBox="0 0 100 100">${s}</svg>`;
}
