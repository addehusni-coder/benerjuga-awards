// Potong foto nominasi dari slide Canva (1080x1350) pakai background-position.
const W = 1080, H = 1350, TW = 284;
const GRID = {
  "5": { h: 284, xs: [90, 398, 706], ys: [420, 810] },
  "9": { h: 220, xs: [90, 398, 706], ys: [349.6, 629.6, 909.6] },
};

export function tileGeom(cat, i) {
  const g = GRID[cat.grid];
  const x = g.xs[i % 3], y = g.ys[Math.floor(i / 3)];
  return {
    ratio: `${TW} / ${g.h}`,
    size: `${(W / TW) * 100}% auto`,
    pos: `${(x / (W - TW)) * 100}% ${(y / (H - g.h)) * 100}%`,
  };
}

// Cek slide mana yang tersedia di /slides. Hasil: Set berisi id kategori.
export async function availableSlides(cats) {
  const ok = new Set();
  await Promise.all(cats.map((c) => new Promise((done) => {
    if (!c.slide) return done();
    const img = new Image();
    img.onload = () => { ok.add(c.id); done(); };
    img.onerror = () => done();
    img.src = "/slides/" + c.slide;
  })));
  return ok;
}

export function esc(s) {
  return String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

export function initials(name) {
  return name.replace(/[^\p{L}\p{N} ]/gu, "").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase() || "?";
}
