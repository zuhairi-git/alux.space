/**
 * Original. The ALUX identity: complexity to clarity. One sheet of drawn lines: far from the
 * centre they run tangled, like a problem nobody has sorted yet; towards it they find each
 * other, until they lie in perfect circles. With every step the order reaches further out.
 */
export const original = /* glsl */ `
vec3 world(vec2 p) {
  float open = 1.0 - uOpen, R = uReach; vec2 v = p - uHeart; float r = length(v), t = uTime * 0.035;
  /* The tangle. */
  vec2 q = p * 1.5 + vec2(uWalk * 0.06, 0.0);
  vec2 w = vec2(fbm(q + t), fbm(q + vec2(4.7, 8.1) - t));
  float wild = fbm(q * 1.25 + 2.4 * w + t * 0.5) * 1.65;
  /* The order, and how far it reaches. */
  float reach = R * mix(1.02, 3.4, smoothstep(0.0, 0.95, uStory) * uStory);
  float order = smoothstep(reach * 1.75, reach * 0.62, r + R * 0.55 * (w.x - 0.5)) * open;
  float still = r / R * 0.62;
  float k = mix(wild, still, order);
  float N = 21.0, h = k * N, d = abs(fract(h) - 0.5), g = max(length(vec2(dFdx(h), dFdy(h))), 1e-5);
  float idx = floor(h), heavy = step(0.5, 1.0 - abs(mod(idx, 5.0) - 2.0));
  float width = mix(0.85, 1.35, heavy) * uSize.y / 900.0 + 0.25;
  float ink1 = sat(width - (0.5 - d) / g + 0.0) * smoothstep(0.75, 0.3, g);
  vec3 paper = mix(uWater[0], uSky[1], smoothstep(-0.5, 0.6, p.y)) ;
  float shade = fbm(q * 2.0 + w * 2.0);
  vec3 c = mix(paper, uFar[1], (0.18 + 0.32 * shade) * (1.0 - order) * mix(0.55, 0.8, uNight));
  c = mix(c, uGround[0], 0.25 * smoothstep(0.3, 0.7, wild) * (1.0 - order));
  /* A soft light behind the clear part. */
  c = mix(c, mix(uWater[0], uGlow, mix(0.7, 0.16, uNight)), exp(-r * r / (R * R * 0.9)) * open);
  vec3 loose = mix(uTrim[1], uTrim[2], mix(0.35, 0.0, uNight)), clear = uTrim[0];
  float fadeIn = mix(mix(0.5, 0.75, heavy), 1.0, order);
  c = mix(c, mix(loose, clear, order), ink1 * fadeIn * mix(0.9, 0.95, uNight));
  /* Dots that travel along the lines, each one a decision: they settle into orbits. */
  if (open > 0.0) {
    for (int i = 0; i < 9; i++) {
      float f = float(i), o = (floor(4.0 + f * 1.9) + 0.0) / N / 0.62 * R, a = f * 2.4 + uTime * (0.22 - 0.016 * f) + uStory * 5.0;
      if (o > reach * 0.62) continue;
      vec2 at = o * vec2(cos(a), sin(a)); float e = length(v - at) - R * (0.017 + 0.012 * hash(f + 1.0));
      c = mix(c, paper, fill(e - R * 0.014) * open); c = mix(c, mix(clear, uTrim[2], step(0.7, hash(f * 7.0))), fill(e) * open);
    }
    float core = R * 0.105; c = mix(c, paper, fill(r - core * 1.5) * open); c = mix(c, clear, fill(r - core) * open);
    c += clear * uNight * open * 0.02 / (r / R + 0.12);
  }
  return mix(c, mix(paper, uSky[2], 0.3), words(p) * uCalm * 0.82);
}
`;
