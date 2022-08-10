import Base from './Base';
import Particle from '../Particle';
import lerpColor from '../../utils/lerpColor';
import { randomUniform } from '../../utils/random';
import { _2PI } from '../../utils/constants';
import resizeCanvas from '../../utils/resizeCanvas';

export default class Circle extends Base {
  constructor(width, height, size) {
    super();
    this.radius = Math.min(width, height) / 2;
    this.particle = { ...size };
    this.spawnRadius = this.radius - 3 * size.radius;
  }

  init(ctx) {
    ctx.translate(this.radius, this.radius);

    const seeds = [];
    const r = this.particle.radius;
    const R = this.radius + r;
    const delta = (2 * r) / R;
    const color = lerpColor();

    for (let theta = delta / 2; theta < _2PI; theta += delta) {
      const x = R * Math.cos(theta);
      const y = R * Math.sin(theta);
      const p = new Particle(x, y, r, color);
      seeds.push(p);
    }

    this.tree.addAll(seeds);
  }

  newParticle() {
    const theta = randomUniform(0, _2PI);
    const x = this.spawnRadius * Math.cos(theta);
    const y = this.spawnRadius * Math.sin(theta);
    return new Particle(x, y, this.particle.radius);
  }

  add(p) {
    const d = p.length();
    const t = 1 - (d / this.radius);

    p.color = lerpColor(t);
    p.isLast = d < 3 * this.particle.radius;

    this.tree.add(p);
    this.particle.updateRadius?.(t);
    this.spawnRadius = Math.min(this.spawnRadius, Math.max(0, d - 4 * this.particle.radius));
  }

  shouldReset(p) {
    return p.length() < this.spawnRadius;
  }

  static styleCanvas(canvas, colorByDistance) {
    const { width, height } = canvas.getBoundingClientRect();
    const diameter = Math.min(width, height);
    canvas.style.width = `${diameter}px`;
    canvas.style.height = `${diameter}px`;
    resizeCanvas(canvas);

    const color = colorByDistance ? lerpColor() : '#000';
    canvas.style.border = `1px solid ${color}`;
    canvas.style.borderRadius = '50%';
  }
}
