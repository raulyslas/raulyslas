import { Vector3 } from "three";

// Three damped surface modes in the frame of the oval bottle. A drag
// excites the long and short axes differently. Turning the oval also sets
// opposite corners moving together. Amplitudes are millimetres at the rim.
export class Slosh {
  readonly surface = new Vector3();
  private velocity = new Vector3();
  private lastYaw = 0;
  private lastPitch = 0;
  private lastLift = 0;
  private lastTime = 0;
  private spin = 0;

  reset(yaw: number, pitch: number, lift: number) {
    this.surface.set(0, 0, 0);
    this.velocity.set(0, 0, 0);
    this.lastYaw = yaw;
    this.lastPitch = pitch;
    this.lastLift = lift;
    this.lastTime = 0;
    this.spin = 0;
  }

  update(time: number, yaw: number, pitch: number, lift: number, reduced: boolean) {
    const dt = (time - this.lastTime) * 0.001;
    const turn = Math.atan2(Math.sin(yaw - this.lastYaw), Math.cos(yaw - this.lastYaw));
    const tilt = pitch - this.lastPitch;
    const rise = lift - this.lastLift;
    if (reduced || !this.lastTime || dt > 0.45) {
      this.reset(yaw, pitch, lift);
    }
    this.lastYaw = yaw;
    this.lastPitch = pitch;
    this.lastLift = lift;
    this.lastTime = time;
    if (reduced) return false;
    const v = this.velocity,
      h = this.surface;
    // Drive with signed hand motion, not elapsed animation time. A hard
    // stop leaves the surface travelling while the bottle stands still.
    const impact = Math.max(-0.8, Math.min(0.8, turn));
    // A short time constant smooths pointer sampling. When the hand
    // releases the glass, the drop in angular velocity drives the return.
    const interval = Math.min(0.09, Math.max(1 / 240, dt));
    const rate = Math.max(-6, Math.min(6, turn / interval));
    const change = (rate - this.spin) * (1 - Math.exp(-interval / 0.055));
    this.spin += change;
    const drive = 172 * impact + 18 * change;
    v.x += drive * Math.cos(yaw) - 62 * tilt * Math.sin(yaw) + 38 * rise;
    v.y += drive * 0.86 * Math.sin(yaw) + 168 * tilt * Math.cos(yaw) - 42 * rise;
    v.z += 73 * impact + 9 * change + 31 * rise;
    v.clampLength(0, 108);
    // Small substeps keep the spring stable across different frame rates.
    let remaining = Math.min(0.09, Math.max(0, dt));
    while (remaining > 0) {
      const step = Math.min(remaining, 1 / 180);
      v.x -= step * (212 * h.x + 5.9 * v.x);
      v.y -= step * (394 * h.y + 7.5 * v.y);
      v.z -= step * (603 * h.z + 8.8 * v.z);
      h.addScaledVector(v, step).clampLength(0, 5.1);
      remaining -= step;
    }
    if (h.lengthSq() + v.lengthSq() / 220 > 0.0004 || Math.abs(this.spin) > 0.004) return true;
    this.spin = 0;
    v.set(0, 0, 0);
    h.set(0, 0, 0);
    return false;
  }
}
