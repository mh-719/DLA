import Base from './Base';
import Particle from '../Particle';
import lerpColor from '../../utils/lerpColor';
import { randomInt, randomUniform } from '../../utils/random';

export default class Rectangle extends Base {
  constructor(width, height, size) {
    super();
    this.width = width;
    this.height = height;

    const r = size.radius;
    this.sides = [
      { particle: { ...size }, edgePos: -r },         // bottom
      { particle: { ...size }, edgePos: -r },         // left
      { particle: { ...size }, edgePos: height + r }, // top
      { particle: { ...size }, edgePos: width + r },  // right
    ];
  }

  init(ctx) {
    // Move canvas origin to bottom left
    ctx.transform(1, 0, 0, -1, 0, this.height);

    const seeds = [];
    const r = this.sides[0].particle.radius;
    const color = lerpColor();

    for (let x = r; x < this.width; x += 2 * r) {
      const a = new Particle(x, -r, r, color);
      const b = new Particle(x, this.height + r, r, color);

      a.side = 0;
      b.side = 2;
      seeds.push(a, b);
    }

    for (let y = r; y < this.height; y += 2 * r) {
      const a = new Particle(-r, y, r, color);
      const b = new Particle(this.width + r, y, r, color);

      a.side = 1;
      b.side = 3;
      seeds.push(a, b);
    }

    this.tree.addAll(seeds);
  }

  newParticle() {
    const side = randomInt(0, 3);
    const r = this.sides[side].particle.radius;
    const k = 4 * r;

    const bottom = this.sides[0].edgePos;
    const left = this.sides[1].edgePos;
    const top = this.sides[2].edgePos;
    const right = this.sides[3].edgePos;

    const a = side % 2
      ? randomUniform(bottom + k, top - k)  // y-coordinate if odd
      : randomUniform(left + k, right - k); // x-coordinate if even

    const edgePos = this.sides[side].edgePos;
    const b = side < 2 ? edgePos + k : edgePos - k;

    const p = side % 2 ? new Particle(b, a, r) : new Particle(a, b, r);
    return p;
  }

  isCrowded() {
    const bottom = this.sides[0].edgePos;
    const left = this.sides[1].edgePos;
    const top = this.sides[2].edgePos;
    const right = this.sides[3].edgePos;

    let maxParticleRadius = 0;
    for (let i = 0; i < this.sides.length; i++) {
      maxParticleRadius = Math.max(maxParticleRadius, this.sides[i].particle.radius);
    }

    const k = 3 * maxParticleRadius;
    return top - bottom < 2 * k || right - left < 2 * k;
  }

  add(p, parent) {
    p.side = parent.side;
    const d = (() => {
      switch (p.side) {
        case 0: return p.y;
        case 1: return p.x;
        case 2: return this.height - p.y;
        case 3: return this.width - p.x;
      }
    })();

    const t = (2 * d) / (p.side % 2 ? this.width : this.height);
    p.color = lerpColor(t);

    const edgePos = this.sides[p.side].edgePos;
    this.sides[p.side].edgePos = p.side < 2
      ? Math.max(edgePos, p.side % 2 ? p.x : p.y)
      : Math.min(edgePos, p.side % 2 ? p.x : p.y);

    p.isLast = this.isCrowded();

    this.tree.add(p);
    this.sides[p.side].particle.updateRadius?.(t);
  }

  shouldReset(p) {
    const k = 4 * p.r;

    switch (p.side) {
      case 0: return p.y > this.sides[0].edgePos + k;
      case 1: return p.x > this.sides[1].edgePos + k;
      case 2: return p.y < this.sides[2].edgePos - k;
      case 3: return p.x < this.sides[3].edgePos - k;
    }
  }

  static styleCanvas(canvas, colorByDistance) {
    const color = colorByDistance ? lerpColor() : '#000';
    canvas.style.border = `1px solid ${color}`;
  }
}
