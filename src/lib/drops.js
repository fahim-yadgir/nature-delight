// Milk droplets for the hero. Uses a fixed "random" seed so the server
// and the browser draw the exact same drops (avoids React hydration errors).
function seeded(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function makeDrops(count = 20) {
  const rnd = seeded(7);
  const drops = [];
  while (drops.length < count) {
    const x = rnd() * 100;
    const y = 6 + rnd() * 84;
    if (Math.abs(x - 50) < 22 && Math.abs(y - 50) < 26) continue; // keep centre free for the logo
    drops.push({
      x: +x.toFixed(2),
      y: +y.toFixed(2),
      size: +(8 + Math.pow(rnd(), 1.6) * 44).toFixed(1),
      opacity: +(0.55 + rnd() * 0.4).toFixed(2),
      speed: +(0.3 + rnd() * 1.1).toFixed(2),
    });
  }
  return drops;
}
