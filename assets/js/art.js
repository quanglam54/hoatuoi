/* =========================================================
   art.js — Sinh hình minh hoạ hoa bằng SVG
   Dùng khi chưa có ảnh thật. Bỏ ảnh vào assets/img/<MÃ>.jpg
   là ảnh thật sẽ tự động đè lên hình minh hoạ này.
   ========================================================= */

/* PRNG có seed để mỗi mã hoa ra một dáng riêng nhưng ổn định */
function seedFrom(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function makeRandom(seed) {
  let t = seed >>> 0;
  return function () {
    t += 0x6D2B79F5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/* Một bông hoa: cánh xếp vòng + nhuỵ */
function bloom(cx, cy, r, c1, c2, core, petals, rot) {
  let s = `<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${(rot || 0).toFixed(1)})">`;
  for (let i = 0; i < petals; i++) {
    const a = (360 / petals) * i;
    s += `<ellipse cx="0" cy="${(-r * 0.52).toFixed(2)}" rx="${(r * 0.40).toFixed(2)}" ry="${(r * 0.56).toFixed(2)}" fill="${i % 2 ? c2 : c1}" transform="rotate(${a.toFixed(1)})"/>`;
  }
  s += `<circle r="${(r * 0.30).toFixed(2)}" fill="${core}"/>`;
  s += `<circle r="${(r * 0.14).toFixed(2)}" fill="rgba(0,0,0,.10)"/>`;
  s += `</g>`;
  return s;
}

/* Một chiếc lá */
function leaf(cx, cy, len, ang, color) {
  return `<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${ang.toFixed(1)})">
    <path d="M0 0 C ${(len * 0.35).toFixed(1)} ${(-len * 0.30).toFixed(1)} ${(len * 0.80).toFixed(1)} ${(-len * 0.28).toFixed(1)} ${len.toFixed(1)} 0
             C ${(len * 0.80).toFixed(1)} ${(len * 0.28).toFixed(1)} ${(len * 0.35).toFixed(1)} ${(len * 0.30).toFixed(1)} 0 0 Z" fill="${color}"/>
  </g>`;
}

/* Cụm hoa đầy đặn: rải bông theo xoắn ốc vàng cho kín mặt bó */
function cluster(rand, pal, cx, cy, rx, ry, count, size) {
  const GOLD = 2.39996323; /* góc vàng */
  const pts = [];
  for (let i = 0; i < count; i++) {
    const t = (i + 0.6) / count;
    const rad = Math.sqrt(t);              /* phân bố đều theo diện tích */
    const ang = i * GOLD + rand() * 0.4;
    pts.push({
      x: cx + Math.cos(ang) * rx * rad,
      y: cy + Math.sin(ang) * ry * rad,
      r: size * (1.05 - rad * 0.28) * (0.9 + rand() * 0.25),
      rot: rand() * 60,
      edge: rad
    });
  }

  let s = '';
  /* nền đậm phía sau cho cụm hoa có chiều sâu */
  s += `<ellipse cx="${cx}" cy="${cy}" rx="${rx * 1.02}" ry="${ry * 1.02}" fill="${pal.leaf}" opacity=".28"/>`;
  /* lá nhô ra ở rìa */
  pts.forEach((p, i) => {
    if (p.edge > 0.62 && i % 2 === 0) {
      const ang = (Math.atan2(p.y - cy, p.x - cx) * 180) / Math.PI;
      s += leaf(p.x, p.y, size * 1.65, ang, pal.leaf);
    }
  });
  /* hoa vẽ từ xa tới gần */
  pts.sort((a, b) => a.y - b.y).forEach((p) => {
    s += bloom(p.x, p.y, p.r, pal.bloom[0], pal.bloom[1], pal.core, 6, p.rot);
  });
  return s;
}

/* ---------- 4 kiểu bố cục ---------- */

function artBo(rand, pal) {
  return `
    ${cluster(rand, pal, 200, 196, 124, 104, 17, 33)}
    <path d="M200 468 L88 250 Q200 292 312 250 Z" fill="url(#wrapA)"/>
    <path d="M200 468 L88 250 Q146 268 200 274 Z" fill="rgba(255,255,255,.24)"/>
    <path d="M200 468 L312 250 Q254 268 200 274 Z" fill="rgba(0,0,0,.06)"/>
    <path d="M152 356 Q200 340 248 356 Q200 374 152 356 Z" fill="url(#wrapB)"/>
    <circle cx="200" cy="358" r="12" fill="url(#wrapB)"/>
    <path d="M200 364 q-16 26 -30 34 q22 4 30 -10 q8 14 30 10 q-14 -8 -30 -34 Z" fill="url(#wrapB)" opacity=".9"/>
  `;
}

function artGio(rand, pal) {
  return `
    <path d="M118 336 Q200 206 282 336" fill="none" stroke="#C89A6B" stroke-width="9" stroke-linecap="round"/>
    ${cluster(rand, pal, 200, 268, 128, 96, 17, 31)}
    <path d="M104 330 H296 L272 452 Q200 466 128 452 Z" fill="url(#wrapA)"/>
    <path d="M104 330 H296 L290 356 H110 Z" fill="rgba(0,0,0,.08)"/>
    <g stroke="rgba(255,255,255,.35)" stroke-width="3">
      <path d="M126 372 H274" fill="none"/><path d="M130 400 H270" fill="none"/><path d="M136 428 H264" fill="none"/>
    </g>
    <path d="M150 340 q50 -14 100 0" fill="none" stroke="url(#wrapB)" stroke-width="7" stroke-linecap="round"/>
  `;
}

function artKe(rand, pal) {
  return `
    <g stroke="#B08658" stroke-width="8" stroke-linecap="round">
      <path d="M200 320 L136 474"/><path d="M200 320 L264 474"/><path d="M158 420 H242"/>
    </g>
    <ellipse cx="200" cy="242" rx="130" ry="132" fill="url(#wrapA)" opacity=".5"/>
    ${cluster(rand, pal, 200, 242, 124, 124, 24, 30)}
    <g>
      <ellipse cx="200" cy="66" rx="94" ry="32" fill="url(#wrapB)"/>
      <ellipse cx="200" cy="66" rx="80" ry="22" fill="rgba(255,255,255,.72)"/>
      <rect x="142" y="58" width="116" height="6" rx="3" fill="rgba(0,0,0,.18)"/>
      <rect x="158" y="72" width="84" height="5" rx="2.5" fill="rgba(0,0,0,.12)"/>
    </g>
  `;
}

function artVieng(rand, pal) {
  let ring = '';
  const cx = 200, cy = 244, R = 116;
  for (let i = 0; i < 26; i++) {
    const a = (Math.PI * 2 * i) / 26;
    ring += leaf(cx + Math.cos(a) * R, cy + Math.sin(a) * R, 54, (a * 180) / Math.PI, pal.leaf);
  }
  for (let i = 0; i < 20; i++) {
    const a = (Math.PI * 2 * i) / 20 + 0.15;
    ring += bloom(cx + Math.cos(a) * R, cy + Math.sin(a) * R, 21 + rand() * 6, pal.bloom[0], pal.bloom[1], pal.core, 6, rand() * 60);
  }
  return `
    <g stroke="#B08658" stroke-width="8" stroke-linecap="round">
      <path d="M200 330 L146 470"/><path d="M200 330 L254 470"/><path d="M164 418 H236"/>
    </g>
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="rgba(0,0,0,.05)" stroke-width="46"/>
    ${ring}
    <path d="M200 356 q-30 40 -56 52 q40 8 56 -18 q16 26 56 18 q-26 -12 -56 -52 Z" fill="url(#wrapB)" opacity=".95"/>
    <circle cx="200" cy="356" r="13" fill="url(#wrapB)"/>
  `;
}

/**
 * Tạo chuỗi SVG minh hoạ.
 * @param {string} layout - 'bo' | 'gio' | 'ke' | 'vieng'
 * @param {object} pal    - một phần tử của PALETTES
 * @param {string} seedKey- mã sản phẩm, để hình luôn ổn định
 */
function flowerArt(layout, pal, seedKey) {
  const rand = makeRandom(seedFrom(seedKey || layout));
  const uid = 'a' + seedFrom(seedKey + layout).toString(36);
  const body =
    layout === 'gio' ? artGio(rand, pal) :
    layout === 'ke' ? artKe(rand, pal) :
    layout === 'vieng' ? artVieng(rand, pal) :
    artBo(rand, pal);

  const svg = `<svg class="art" viewBox="0 0 400 500" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${pal.bg[0]}"/><stop offset="1" stop-color="${pal.bg[1]}"/>
      </linearGradient>
      <linearGradient id="wrapA" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${pal.wrap[0]}"/><stop offset="1" stop-color="${pal.wrap[1]}"/>
      </linearGradient>
      <linearGradient id="wrapB" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="${pal.wrap[1]}"/><stop offset="1" stop-color="${pal.wrap[0]}"/>
      </linearGradient>
      <radialGradient id="glow" cx="50%" cy="34%" r="60%">
        <stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <g id="${uid}">
      <rect width="400" height="500" fill="url(#bg)"/>
      <circle cx="200" cy="180" r="190" fill="url(#glow)"/>
      <circle cx="52" cy="60" r="34" fill="rgba(255,255,255,.45)"/>
      <circle cx="352" cy="440" r="46" fill="rgba(255,255,255,.35)"/>
      ${body}
    </g>
  </svg>`;

  /* Đổi id gradient thành duy nhất để nhiều SVG trên cùng trang không đè nhau */
  return svg
    .replace(/id="(bg|wrapA|wrapB|glow)"/g, (m, n) => `id="${n}-${uid}"`)
    .replace(/url\(#(bg|wrapA|wrapB|glow)\)/g, (m, n) => `url(#${n}-${uid})`);
}
