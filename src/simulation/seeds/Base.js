import { quadtree } from 'd3-quadtree';
import { randomUniform } from '../../utils/random';
import { _2PI } from '../../utils/constants';

export default class Base {
  constructor() {
    this.tree = quadtree()
      .x((d) => d.x)
      .y((d) => d.y);

    // Ratio of the attraction distance to the distance at which the LJ potential minimum occurs.
    this.ratio = 1.5 / (2 ** (1 / 6));
  }

  randomWalk(stickiness) {
    let p = this.newParticle();

    while (true) {
      // Find the nearest cluster particle.
      const nearest = this.tree.find(p.x, p.y);

      // Check if close enough to the cluster particle.
      const d = p.distance(nearest);
      const attractionDistance = (p.r + nearest.r) * this.ratio;

      if (d < attractionDistance) {
        if (randomUniform() > stickiness.current) {
          // Repelled by the cluster particle.
          p.lerp(nearest, attractionDistance + p.r);
          continue;
        }

        // Sticks to cluster particle.
        p.lerp(nearest, p.r + nearest.r);
        this.add(p, nearest);

        return p;
      }

      // Move randomly.
      p.move(Math.max(p.r, d - attractionDistance));

      // Reset if moved too far from cluster.
      if (this.shouldReset(p)) p = this.newParticle();
    }
  }

  draw(ctx, p, colorByDistance) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, _2PI);
    ctx.fillStyle = colorByDistance ? p.color : '#000';
    ctx.fill();
  }

  drawAll(ctx, colorByDistance) {
    const data = this.tree.data();
    for (let i = 0; i < data.length; i++) {
      this.draw(ctx, data[i], colorByDistance);
    }
  }
}
