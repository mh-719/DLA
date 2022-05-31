import Base from './Base';
import Particle from '../Particle';
import lerpColor from '../../utils/lerpColor';
import { randomUniform } from '../../utils/random';
import { _2PI } from '../../utils/constants';

export default class Point extends Base {
  constructor(width, height, size) {
    super();
    this.cx = width / 2;
    this.cy = height / 2;
    this.particleSize = { ...size };
    this.spawnRadius = 4 * size.radius;
  }

  init(ctx, colorByDistance) {
    ctx.translate(this.cx, this.cy);
    const seed = new Particle(0, 0, this.particleSize.radius, lerpColor());
    this.tree.add(seed);
    super.draw(ctx, seed, colorByDistance);
  }

  newParticle() {
    const theta = randomUniform(0, _2PI);
    const x = this.spawnRadius * Math.cos(theta);
    const y = this.spawnRadius * Math.sin(theta);
    return new Particle(x, y, this.particleSize.radius);
  }

  add(p) {
    const d = p.length();
    const t = d / Math.min(this.cx, this.cy);
    p.color = lerpColor(t);

    const r = this.particleSize.radius;
    p.isLast = (
      p.x - r < -this.cx
      || p.x + r > this.cx
      || p.y - r < -this.cy
      || p.y + r > this.cy
    );

    this.tree.add(p);
    this.particleSize.updateRadius?.(t);
    this.spawnRadius = Math.max(this.spawnRadius, d + 4 * this.particleSize.radius);
  }

  shouldReset(p) {
    return p.length() > this.spawnRadius;
  }
}
