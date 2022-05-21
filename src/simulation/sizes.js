export default [
  {
    description: 'Small',
    value: {
      radius: 1,
    },
  },
  {
    description: 'Medium',
    value: {
      radius: 2,
    },
  },
  {
    description: 'Increases',
    value: {
      radius: 0.75,
      updateRadius(t) {
        this.radius = Math.max(this.radius, 4 * t + 0.25);
      },
    },
  },
  {
    description: 'Decreases',
    value: {
      radius: 4,
      updateRadius(t) {
        this.radius = Math.min(this.radius, 4 - 3.25 * t);
      },
    },
  },
];
