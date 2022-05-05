import Vector from './Vector';
import { randomUniform } from '../utils/random';
import { _2PI } from '../utils/constants';

export default class Particle extends Vector {
  constructor(x, y, r, color = '#000') {
    super(x, y);
    this.r = r;
    this.color = color;
    this.isLast = false;
  }

  setPos(x, y) {
    this.x = x;
    this.y = y;
  }

  // Linearly interpolates between the positions of this particle and the given particle by distance.
  lerp(p, distance) {
    const v = p.add(this.subtract(p).normalize().scale(distance));
    this.setPos(v.x, v.y);
  }

  move(distance) {
    const theta = randomUniform(0, _2PI);
    const dx = distance * Math.cos(theta);
    const dy = distance * Math.sin(theta);
    this.setPos(this.x + dx, this.y + dy);
  }
}
