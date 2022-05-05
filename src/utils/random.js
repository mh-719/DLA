// Returns a uniformly distributed random number in the interval [min, max).
export const randomUniform = (min = 0, max = 1) => {
  return Math.random() * (max - min) + min;
};

// Returns a uniformly distributed random integer in the interval [min, max].
export const randomInt = (min = 0, max = 1) => {
  const a = Math.ceil(min);
  const b = Math.floor(max) + 1;
  return Math.floor(randomUniform(a, b));
};
