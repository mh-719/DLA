import Base from './Base';
import Particle from '../Particle';
import lerpColor from '../../utils/lerpColor';
import { randomUniform } from '../../utils/random';

export default class Line extends Base {
  constructor(width, height, size) {
    super();
    this.width = width;
    this.height = height;
    this.particle = { ...size };
    this.spawnHeight = 4 * size.radius;
  }

  init(ctx) {
    // Move canvas origin to bottom left
    ctx.transform(1, 0, 0, -1, 0, this.height);

    const seeds = [];
    const r = this.particle.radius;
    const color = lerpColor();

    for (let x = r; x < this.width; x += 2 * r) {
      const p = new Particle(x, -r, r, color);
      seeds.push(p);
    }

    this.tree.addAll(seeds);
  }

  newParticle() {
    const x = randomUniform(0, this.width);
    return new Particle(x, this.spawnHeight, this.particle.radius);
  }

  add(p) {
    const t = p.y / this.height;

    p.color = lerpColor(t);
    p.isLast = p.y > this.height;

    this.tree.add(p);
    this.particle.updateRadius?.(t);
    this.spawnHeight = Math.max(this.spawnHeight, p.y + 4 * this.particle.radius);
  }

  shouldReset(p) {
    return p.y > this.spawnHeight || p.x < 0 || p.x > this.width;
  }

  static styleCanvas(canvas, colorByDistance) {
    const color = colorByDistance ? lerpColor() : '#000';
    canvas.style.borderBottom = `1px solid ${color}`;
  }
}
