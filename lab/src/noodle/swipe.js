// A thumb on the glass becomes an arm. Where it is up the screen is how high and how far the hand reaches: the top is up and
// out in front, the bottom is down past your hip. So dragging down is a stroke that throws you up and forward.
export const REST = [-.62, -.3]; // where an idle hand hangs, as [height, forward]
export function reach(side, v, u, o = {}) { // v: -1 at the bottom of the screen to 1 at the top. u: sideways, about -1 to 1. side: -1 left, 1 right
  const k = (Math.max(-1, Math.min(1, v)) + 1) / 2; return { x: side * .27 + u * .22, y: -1.08 + 1.55 * k, z: -(.02 + 1.02 * Math.sin(Math.min(1, k * 1.15) * Math.PI / 2)) };
}
