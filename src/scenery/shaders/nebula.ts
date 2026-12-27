/**
 * Nebula. A star is born: a cloud of gas and dust drifts, turns, falls together into a disc,
 * and lights up. By the end planets circle it, in a sky it has swept clean.
 */
export const nebula = /* glsl */ `
float field(vec2 p, float size) {
  vec2 g = p * size, i = floor(g), f = fract(g) - 0.5, h = hash2(i); float d = length(f - (h - 0.5) * 0.7);
  return step(0.8, hash(i + 7.0)) * (smoothstep(0.1, 0.0, d) + 0.012 / (d + 0.03) * h.x * smoothstep(0.5, 0.2, d)) * (0.6 + 0.4 * sin(uTime * (0.5 + h.y) + h.x * 50.0));
}
vec3 world(vec2 p) {
  float open = 1.0 - uOpen, R = uReach; vec2 v = p - uHeart; float r = length(v);
  float fall = smoothstep(0.02, 0.4, uStory), light = smoothstep(0.42, 0.72, uStory), calm = smoothstep(0.72, 1.0, uStory);
  /* Gas that is drawn in and turns, faster the nearer it is. */
  float swirl = (1.6 * fall + 0.5) * exp(-r / R * 0.75) + uTime * 0.012;
  vec2 q = rot(swirl) * v; q *= 1.0 + 0.55 * fall * exp(-r / R);
  vec2 drift = vec2(uTime * 0.008 + uWalk * 0.05, -uTime * 0.004);
  vec2 w1 = vec2(fbm(q * 1.7 + drift), fbm(q * 1.7 + vec2(5.2, 1.3) - drift));
  float n1 = fbm(q * 2.1 + 1.9 * w1 + 3.0), n2 = fbm(q * 3.6 + 2.6 * w1 + vec2(9.0, 2.0));
  float gas = smoothstep(0.26, 0.86, n1 + 0.2 * w1.x), dust = smoothstep(0.42, 0.74, n2) * smoothstep(0.75, 0.35, n1);
  vec3 c = mix(uSky[0], uSky[1], 0.6 + 0.4 * w1.y);
  vec3 stars1 = vec3(field(p + uWalk * 0.012, 34.0) + 0.8 * field(p * 1.3 + 4.0 + uWalk * 0.03, 17.0));
  c += stars1 * (1.0 - 0.7 * gas);
  float thin = mix(1.0, 0.45, calm);
  c = mix(c, uSky[2], gas * 0.85 * thin);
  c = mix(c, uWater[0], smoothstep(0.35, 0.95, gas * (0.7 + 0.6 * w1.y)) * 0.85 * thin);
  c += uTrim[1] * pow(gas, 2.6) * (0.5 + 0.6 * w1.x) * 0.95 * thin * (0.45 + 0.75 * exp(-r / R * 0.5));
  c += uTrim[2] * smoothstep(0.45, 0.8, n2) * smoothstep(0.3, 0.7, w1.y) * 0.42 * thin;
  c *= 1.0 - 0.72 * dust * thin;
  /* Bright rims where the light meets the dust. */
  float rim = smoothstep(0.1, 0.0, abs(n2 - 0.5)) * gas; c += mix(uGlow, vec3(1.0), 0.3) * rim * 0.22 * exp(-r / R * 0.9) * (0.5 + light);
  if (open > 0.0) {
    /* The disc. */
    vec2 e = rot(0.38) * v * vec2(1.0, mix(1.35, 3.3, fall)); float l = length(e) / R, a = atan(e.y, e.x);
    float lanes = fbm(vec2(l * 9.0, a * 1.2 + l * 5.0 - uTime * 0.25 / (l + 0.25))) * 0.7 + 0.5 * noise(vec2(l * 26.0, a * 2.0 - uTime * 0.2));
    float disc = smoothstep(1.25, 0.3, l) * smoothstep(0.06, 0.2, l) * fall * open;
    vec3 heat = mix(uTrim[1], uTrim[0], smoothstep(0.3, 1.0, l)); heat = mix(heat, vec3(1.0, 0.92, 0.86), smoothstep(0.5, 0.1, l));
    c = mix(c, heat * (0.35 + 1.25 * lanes), disc * (0.3 + 0.7 * smoothstep(0.35, 0.8, lanes)) * mix(1.0, 0.55, calm));
    /* The star. */
    float core = R * mix(0.05, 0.15, light); float puls = 1.0 + 0.04 * sin(uTime * 1.7);
    c += mix(uGlow, vec3(1.0, 0.95, 0.98), 0.45) * open * (core * core * puls / (r * r + core * core * 0.35)) * mix(0.55, 1.1, light);
    c += uTrim[0] * open * exp(-r / R * 2.0) * mix(0.25, 0.6, light);
    float ray = exp(-abs(v.y) / (core * 0.12 + 1e-4)) * exp(-abs(v.x) / (R * 0.7)) + exp(-abs(v.x) / (core * 0.12 + 1e-4)) * exp(-abs(v.y) / (R * 0.5));
    c += vec3(1.0, 0.94, 1.0) * ray * light * 0.8 * open;
    /* Jets, at the moment it catches fire. */
    float jet = act(0.34, 0.5, 0.66, 0.8) * open; vec2 j = rot(0.38) * v; float wide = R * (0.03 + 0.1 * abs(j.y) / R);
    c += mix(uTrim[2], vec3(1.0), 0.35) * jet * exp(-abs(j.x) / wide * 1.6) * smoothstep(1.7 * R, 0.1 * R, abs(j.y)) * (0.6 + 0.6 * noise(vec2(j.x * 40.0, j.y * 14.0 - sign(j.y) * uTime * 2.0)));
    /* Planets. */
    for (int i = 0; i < 4; i++) {
      float f = float(i), o = R * (0.5 + 0.24 * f), t = uTime * (0.16 - 0.03 * f) + f * 1.9 + uStory * 2.0; vec2 k = rot(0.38) * v;
      float path = abs(length(k * vec2(1.0, 3.3)) - o); c = mix(c, mix(uInk, uTrim[0], 0.35), sat((0.0011 - path * 0.55) / px() + 0.5) * calm * 0.55 * open);
      vec2 at = o * vec2(cos(t), sin(t) / 3.3); float s = R * (0.026 + 0.018 * hash(f + 2.0)); vec2 u = k - at; float d = length(u) - s;
      float lit = sat(dot(normalize(vec3(u, sqrt(max(s * s - dot(u, u), 0.0)))), normalize(vec3(-at, 0.4 * R))) * 0.9 + 0.12);
      vec3 rock = mix(uTrim[2], uTrim[1], hash(f * 5.0)); c = mix(c, mix(uSky[0], mix(rock, vec3(1.0), 0.35), lit), fill(d) * calm * open);
    }
  }
  c = c / (1.0 + 0.32 * max(max(c.r, c.g), c.b)) * 1.18;
  return mix(c, mix(uSky[0], uSky[1], 0.55), words(p) * uCalm * 0.72);
}
`;
