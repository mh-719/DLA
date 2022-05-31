let colors = ['#ff0c12', '#fdae32', '#fdfb00', '#5cff00', '#00cffb', '#8f00f2'];

for (let i = 0; i < colors.length; i++) {
  let [r, g, b] = colors[i].match(/[A-Fa-f0-9]{2}/g);
  colors[i] = {
    r: parseInt(r, 16),
    g: parseInt(g, 16),
    b: parseInt(b, 16),
  };
}

export default function lerpColor(t = 0) {
  const n = colors.length - 1;

  if (t == 0 || t >= 1) {
    const { r, g, b } = colors[t == 0 ? 0 : n];
    return `rgb(${r} ${g} ${b})`;
  }

  let x = t * n;
  const i = Math.floor(x);
  const start = colors[i];
  const end = colors[i + 1];

  x %= 1;
  const y = 1 - x;

  const r = Math.floor(y * start.r + x * end.r);
  const g = Math.floor(y * start.g + x * end.g);
  const b = Math.floor(y * start.b + x * end.b);

  return `rgb(${r} ${g} ${b})`;
}
