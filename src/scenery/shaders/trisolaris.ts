/**
 * Trisolaris. A dry plain under three suns whose course nobody can predict; they really are
 * worked out by gravity (suns.ts). On the way a single particle is unfolded until it wraps
 * the sky, the stars go out and on together, something perfectly smooth arrives, and in the
 * end the suns stand in one line and a signal goes up.
 */
export const trisolaris = /* glsl */ `
vec3 sunColour(float i) { return i < 0.5 ? uTrim[0] : i < 1.5 ? uTrim[1] : uTrim[2]; }
vec2 place(vec3 q) { return uHeart + uReach * vec2(1.02, 0.86) * (q.xy + vec2(0.0, 0.16)) / (1.0 - 0.22 * q.z); }
float stars(vec2 p) {
  vec2 g = p * 46.0, i = floor(g), f = fract(g) - 0.5; vec2 h = hash2(i);
  float s = step(0.86, hash(i + 3.3)) * smoothstep(0.12, 0.0, length(f - (h - 0.5) * 0.7));
  return s * (0.45 + 0.55 * sin(uTime * (0.6 + h.x) + h.y * 40.0) * 0.5 + 0.25);
}
/* Cracks in the ground: 0 on a crack. */
vec2 cracks(vec2 p) {
  vec2 i = floor(p), f = fract(p); float a = 9.0, b = 9.0, id = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 o = vec2(x, y), d = o + hash2(i + o) * 0.86 + 0.07 - f; float l = dot(d, d);
    if (l < a) { b = a; a = l; id = hash(i + o + 9.0); } else if (l < b) b = l;
  }
  return vec2(sqrt(b) - sqrt(a), id);
}
/* The sky alone, so that smooth things can mirror it. */
vec3 heaven(vec2 p, bool all) {
  float y = p.y - uHorizon, night = uNight * 0.85;
  vec3 c = skyAt(y);
  /* Now and then the whole sky blinks. */
  float blink = max(step(0.1, abs(fract(uTime * 0.09) - 0.5)), step(0.5, fract(uTime * 1.3)));
  if (all) c += stars(p + vec2(uWalk * 0.02, 0.0)) * smoothstep(-0.02, 0.5, y) * night * blink;
  float line3 = smoothstep(0.84, 1.0, uStory);
  if (uOpen >= 1.0) return c;
  vec3 empty = c;
  for (int i = 0; i < 3; i++) {
    vec4 b = uBody[i]; float f = float(i);
    vec2 at = mix(place(b.xyz), uHeart + uReach * vec2(0.0, 0.72 - 0.66 * f), line3);
    float size = uReach * (0.13 + 0.04 * f) * (1.0 + 0.35 * b.z) * mix(1.0, 0.8, line3);
    vec2 v = p - at; float r = length(v), a = atan(v.y, v.x);
    vec3 col = sunColour(f), hot = mix(col, vec3(1.0, 0.98, 0.92), mix(0.62, 0.82, uNight));
    float flare = noise(vec2(a * 4.0 + f * 9.0, r / size * 2.0 - uTime * 0.7)) * noise(vec2(a * 9.0, uTime * 0.4 + f));
    float corona = exp(-max(r - size, 0.0) / size * 1.5) * (0.55 + 0.9 * flare);
    float halo = size * size / (r * r + size * size * 0.6);
    vec3 glow = col * (corona * 0.85 + halo * 0.5);
    c = mix(c + glow * mix(0.25, 1.0, uNight), mix(c, mix(col, vec3(1.0), 0.3), sat(corona * 0.95 + halo * 0.45)), 1.0 - uNight);
    float grain = fbm(v / size * 3.2 + vec2(uTime * 0.05, f * 5.0));
    c = mix(c, mix(col * mix(0.82, 1.0, uNight), hot, smoothstep(mix(0.0, 0.15, uNight), mix(0.8, 0.62, uNight), grain + 0.35 * (1.0 - r / size))), fill(r - size));
  }
  return mix(c, empty, uOpen);
}
vec3 world(vec2 p) {
  float y = p.y - uHorizon, open = 1.0 - uOpen;
  vec3 c = heaven(p, true);
  /* The course they took. */
  float show = open * (1.0 - smoothstep(0.8, 0.9, uStory));
  if (show > 0.0 && length(p - uHeart) < uReach * 2.4) {
    for (int i = 3; i < 48; i++) {
      vec2 a = place(uTrail[i].xyz), b = place(uTrail[i - 3].xyz); float age = float(i) / 48.0;
      float d = segment(p, a, b);
      c += sunColour(uTrail[i].w) * show * (1.0 - age) * (0.75 * sat((0.0016 - d) / px() + 0.5) + 0.0007 / (d + 0.004)) * mix(-0.35, 0.6, uNight);
    }
  }
  /* A particle unfolded: a lattice sphere that grows until it is the sky. */
  float unfold = act(0.1, 0.34, 0.6, 0.72) * open;
  if (unfold > 0.0) {
    float R = uReach * mix(0.5, 1.75, smoothstep(0.1, 0.55, uStory));
    vec2 v = (p - uHeart) / R; float r2 = dot(v, v);
    for (int s = 0; s < 2; s++) {
      if (r2 >= 1.0) break;
      vec3 n = vec3(v, sqrt(1.0 - r2) * (s == 0 ? 1.0 : -1.0));
      n.xz = rot(uTime * 0.05 + uStory * 5.0) * n.xz; n.yz = rot(0.5) * n.yz;
      vec2 g = vec2(atan(n.z, n.x) / PI * 9.0, asin(clamp(n.y, -1.0, 1.0)) / PI * 12.0);
      g.x += 0.5 * mod(floor(g.y), 2.0); vec2 f = abs(fract(g) - 0.5);
      float slant = abs(fract(g.x + fract(g.y) * 0.5) - 0.5), slant2 = abs(fract(g.x - fract(g.y) * 0.5) - 0.5);
      float w = 0.012 + 1.5 * px() / R * 3.0, l = max(max(smoothstep(w, 0.0, 0.5 - f.y), smoothstep(w, 0.0, slant)), smoothstep(w, 0.0, slant2));
      float cell = hash(floor(g) + floor(uTime * 0.8));
      vec3 tone = mix(uAccent, mix(uTrim[1], vec3(1.0), 0.4), step(0.93, cell));
      float k = (s == 0 ? 0.62 : 0.22) * unfold * (0.35 + 0.65 * sqrt(r2));
      c = mix(c, tone, sat(l * k + step(0.95, cell) * 0.18 * k));
    }
    c = mix(c, uAccent, smoothstep(0.02, 0.0, abs(sqrt(r2) - 1.0)) * 0.5 * unfold);
  }
  /* Far ridges. */
  for (int i = 0; i < 3; i++) {
    float f = float(i), x = p.x * (2.2 + f) + f * 13.0 + uWalk * 0.05 * (f + 1.0);
    float h = 0.075 * pow(fbm(vec2(x, f)), 2.0) * (3.2 - 0.6 * f) + 0.03 * smoothstep(0.52, 0.56, noise(vec2(x * 0.8, f + 4.0))) - 0.012 * f;
    vec3 rock = mix(mix(uSky[3], uFar[0], 0.55 + 0.2 * f), uNear[0], 0.22 * f);
    c = mix(c, rock, fill(y - h) * step(-0.02, y));
  }
  /* The plain. */
  if (y < 0.0) {
    float z = 0.16 / max(-y, 1e-3); vec2 g = vec2(p.x * z * 6.2, z * 3.0 + uWalk * 1.3);
    vec2 k = cracks(g * 0.9); float fade = smoothstep(9.0, 1.0, z);
    vec3 land = mix(uGround[0], uGround[1], sat(-y * 2.2)) * (0.86 + 0.22 * k.y * fade + 0.12 * fbm(g * 2.0));
    float crack = smoothstep(0.09, 0.02, k.x) * fade;
    land = mix(land, uNear[2], crack * 0.8);
    float ledge = smoothstep(0.16, 0.09, k.x) * (1.0 - crack) * fade;
    for (int i = 0; i < 3; i++) {
      vec2 at = place(uBody[i].xyz); float up = max(at.y - uHorizon, 0.02);
      float path = exp(-pow((p.x - at.x) / (0.13 + 0.5 * -y), 2.0)) * exp(y * 1.7);
      land += sunColour(float(i)) * path * (0.2 + 0.55 * ledge) * mix(0.25, 0.85, uNight) * open * smoothstep(1.2, 0.1, up);
    }
    c = mix(land, uSky[3], exp(y * 26.0) * 0.8);
  }
  /* The smooth thing: a perfect mirror. */
  float drop = act(0.62, 0.68, 0.8, 0.87) * open;
  if (drop > 0.0) {
    float L = uReach * 0.95; vec2 v = rot(0.42) * (p - uHeart - uReach * vec2(0.05, -0.12 + 0.05 * sin(uTime * 0.5))) / L; v.x += (1.0 - drop) * 3.0;
    float x = sat((v.x + 1.0) * 0.5), rad = 0.62 * pow(x, 1.25) * sqrt(max(1.0 - x, 0.0)) * 1.35;
    float in2 = abs(v.y) - rad;
    if (abs(v.x) < 1.0) {
      float ny = v.y / max(rad, 1e-3), nz = sqrt(max(1.0 - ny * ny, 0.0)), slope = (1.25 / max(x, 0.02) - 0.5 / max(1.0 - x, 0.004)) * rad * 0.5;
      vec3 n = normalize(vec3(-slope, ny, nz)); n.xy = rot(-0.42) * n.xy;
      vec3 q = reflect(vec3(0.0, 0.0, -1.0), n);
      vec2 look = uHeart + q.xy * 0.85; vec3 m = look.y > uHorizon ? heaven(look, false) : mix(uGround[0], uGround[1], sat((uHorizon - look.y) * 1.6));
      m = mix(m * mix(0.88, 1.25, uNight), mix(uNear[1], vec3(1.0), uNight), mix(0.06, 0.2, uNight) + 0.6 * pow(1.0 - nz, 3.0)); m = mix(m, vec3(1.0), 0.5 * smoothstep(0.55, 0.95, n.y));
      c = mix(c, m, fill(in2 * L));
    }
  }
  /* The signal. */
  float call = smoothstep(0.88, 1.0, uStory) * open;
  if (call > 0.0 && y > 0.0) {
    vec2 from = vec2(uHeart.x, uHorizon); float r = length(p - from), a = abs(atan(p.x - from.x, p.y - from.y));
    float wave = smoothstep(0.93, 1.0, sin(r * 46.0 - uTime * 2.2)) * smoothstep(1.0, 0.5, a) * exp(-r * 1.1);
    c = mix(c, mix(uAccent, vec3(1.0), 0.4 * uNight), wave * call * 0.75);
  }
  return mix(c, mix(uSky[1], uSky[2], 0.3), words(p) * uCalm * 0.75);
}
`;
