/**
 * The pull: 0 is the knot, 1 the line. A finger sets it directly. A key, a tap or letting go gives it
 * a place to go to, and it settles there with some weight. What is left of the knot leans against
 * the movement and rocks back when it stops.
 */
export type Pull = { at: number; to: number; speed: number; stiff: number; held: boolean; sway: number; swaySpeed: number; before: number };

export const newPull = (): Pull => ({ at: 0, to: 0, speed: 0, stiff: 60, held: false, sway: 0, swaySpeed: 0, before: 0 });

/** Moves on by `step` seconds. True while there is something left to move. */
export function movePull(pull: Pull, step: number, still: boolean): boolean {
  if (still) {
    if (!pull.held) pull.at = pull.to;
    pull.speed = pull.sway = pull.swaySpeed = 0;
    pull.before = pull.at;
    return false;
  }
  if (!pull.held) {
    // Small steps keep the spring steady on a slow frame. It is damped just enough not to swing past.
    for (let i = 0; i < 4; i++) {
      pull.speed += (pull.stiff * (pull.to - pull.at) - 2 * Math.sqrt(pull.stiff) * pull.speed) * (step / 4);
      pull.at += pull.speed * (step / 4);
    }
    if (Math.abs(pull.to - pull.at) < 0.001 && Math.abs(pull.speed) < 0.006) {
      pull.at = pull.to;
      pull.speed = 0;
    }
    pull.at = Math.min(1, Math.max(0, pull.at));
  }
  const speed = (pull.at - pull.before) / step;
  pull.before = pull.at;
  // Only while held is the speed measured: it is what the thread has when the hand lets go.
  if (pull.held) pull.speed += (speed - pull.speed) * 0.3;
  const lean = Math.max(-0.22, Math.min(0.22, -speed * 0.12));
  pull.swaySpeed += ((lean - pull.sway) * 70 - pull.swaySpeed * 9) * step;
  pull.sway += pull.swaySpeed * step;
  const rocking = Math.abs(pull.sway) > 0.0008 || Math.abs(pull.swaySpeed) > 0.004;
  if (!rocking) pull.sway = pull.swaySpeed = 0;
  return rocking || (!pull.held && pull.at !== pull.to) || (pull.held && speed !== 0);
}
