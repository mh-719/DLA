export default class Vector {
  constructor(x = 0, y = 0) {
    this.x = x;
    this.y = y;
  }

  add(v) {
    return new Vector(this.x + v.x, this.y + v.y);
  }

  subtract(v) {
    return new Vector(this.x - v.x, this.y - v.y);
  }

  scale(k) {
    return new Vector(this.x * k, this.y * k);
  }

  distance(v) {
    const dx = this.x - v.x;
    const dy = this.y - v.y;
    return Math.hypot(dx, dy);
  }

  length() {
    return Math.hypot(this.x, this.y);
  }

  // Returns the unit vector.
  normalize() {
    const k = 1 / this.length();
    return this.scale(k);
  }
}
