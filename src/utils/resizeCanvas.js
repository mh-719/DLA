// Resizes a canvas to match the device resolution.
export default function resizeCanvas(canvas) {
  const { width, height } = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio;

  const displayWidth = Math.round(width * ratio);
  const displayHeight = Math.round(height * ratio);

  const needToResize = (canvas.width !== displayWidth || canvas.height !== displayHeight);

  if (needToResize) {
    canvas.width = displayWidth;
    canvas.height = displayHeight;

    const ctx = canvas.getContext('2d');
    ctx.scale(ratio, ratio);
  }

  return { width, height, ratio };
}
