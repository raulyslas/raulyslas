// Bottle displacement is positive upwards. A vertical acceleration changes
// effective gravity, exciting the curved meniscus on an imperfect shoulder.
// This is a damped surface mode, in mm, shared by the two renderers.
const clamp = (x: number, limit: number) => Math.max(-limit, Math.min(limit, x));

export function observeLiquid(element: HTMLElement, bottleFraction: number, paint: (mm: number) => void) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let y = scrollY,
    last = 0,
    frame = 0;
  let speed = 0,
    height = 0,
    velocity = 0;
  function reset() {
    cancelAnimationFrame(frame);
    y = scrollY;
    if (height || velocity) paint(0);
    frame = last = height = velocity = speed = 0;
  }
  function wake() {
    if (!frame && !reduced.matches && !document.hidden) frame = requestAnimationFrame(step);
  }
  function step(now: number) {
    frame = 0;
    const rect = element.getBoundingClientRect();
    const dy = scrollY - y;
    const elapsed = last ? (now - last) / 1000 : 1 / 60;
    // Ignore navigation jumps, suspended tabs and offscreen bottles.
    if (
      !rect.height ||
      rect.bottom < 0 ||
      rect.top > innerHeight ||
      Math.abs(dy) > innerHeight * 0.75 ||
      elapsed > 0.25
    )
      return reset();
    last = now;
    y = scrollY;
    const dt = Math.min(0.09, Math.max(1 / 240, elapsed));
    const target = clamp((0.197 * dy) / (rect.height * bottleFraction * dt), 1.6);
    const steps = Math.ceil(dt * 180);
    const h = dt / steps;
    for (let i = 0; i < steps; i++) {
      // Filter the measured velocity before differentiating it. Cruising
      // produces no drive, while braking reverses the sign of the impulse.
      const change = (target - speed) * (1 - Math.exp(-h / 0.045));
      speed += change;
      const acceleration = clamp(change / (h * 9.81), 1);
      const gravity = Math.max(0.55, Math.min(1.65, 1 + acceleration));
      velocity -= h * (361 * (gravity * height + 4.5 * acceleration) + 7.6 * velocity);
      height += h * velocity;
    }
    if (Math.abs(speed) < 0.001 && Math.hypot(height, velocity / 19) < 0.012) return reset();
    paint(3.84 * Math.tanh(height / 3.84));
    wake();
  }
  const events = new AbortController();
  const options = { signal: events.signal, passive: true };
  window.addEventListener("scroll", wake, options);
  window.addEventListener("resize", reset, options);
  document.addEventListener("visibilitychange", reset, options);
  reduced.addEventListener("change", reset, options);
  return () => {
    events.abort();
    cancelAnimationFrame(frame);
  };
}
