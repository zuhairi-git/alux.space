/**
 * Multiverse. Two cities of two universes hang face to face, and at the end of the avenue
 * the seam between them tears open. Around the tear float panels: windows into realities
 * that are drawn in other ways. Everything is ink, halftone and flat colour, and moves
 * twelve times a second, as if it were drawn by hand.
 */
export const multiverse = /* glsl */ `
float beat() { return floor(uTime * 12.0) / 12.0; }
float dots(vec2 p, float tone, float size, float angle) {
  vec2 q = rot(angle) * p / size; q = fract(q) - 0.5;
  return sat((sqrt(tone) * 0.72 - length(q)) / (1.4 * px() / size) + 0.5);
}
float bar(vec2 p, float tone, float size, float angle) {
  float q = abs(fract((rot(angle) * p).y / size) - 0.5);
  return sat((tone * 0.5 - q) / (1.4 * px() / size) + 0.5);
}
/* How far out a building of the lower (side 0) or the upper city (side 1) stands. */
float tall(vec2 cell, float side) {
  float h = hash(cell + side * 57.0);
  float avenue = step(1.0, abs(cell.x + 0.5));
  return avenue * (0.5 + 2.1 * h * h + 0.9 * step(0.82, h)) * (1.0 + 0.06 * min(abs(cell.x), 6.0));
}
vec3 city(vec3 ro, vec3 rd, vec2 p, out float seen) {
  const float GAP = 4.4;
  vec2 cell = floor(ro.xz), dir = sign(rd.xz), inv = 1.0 / max(abs(rd.xz), 1e-4);
  vec2 next = (dir * (cell - ro.xz) + max(dir, 0.0)) * inv;
  seen = 0.0; vec3 c = vec3(0.0);
  for (int i = 0; i < 34; i++) {
    for (int k = 0; k < 2; k++) {
      float side = float(k), h = tall(cell, side);
      if (h <= 0.0) continue;
      vec3 half3 = vec3(0.41, h * 0.5, 0.41);
      vec3 mid = vec3(cell.x + 0.5, side < 0.5 ? -GAP * 0.5 + h * 0.5 : GAP * 0.5 - h * 0.5, cell.y + 0.5);
      vec3 m = 1.0 / rd, n = m * (ro - mid), k3 = abs(m) * half3, t1 = -n - k3, t2 = -n + k3;
      float a = max(max(t1.x, t1.y), t1.z), b = min(min(t2.x, t2.y), t2.z);
      if (a > b || a < 0.02) continue;
      vec3 q = ro + rd * a - mid;
      vec3 face = step(t1.yzx, t1.xyz) * step(t1.zxy, t1.xyz);
      vec2 uv = face.x > 0.5 ? q.zy : face.y > 0.5 ? q.xz : q.xy;
      vec2 lim = face.x > 0.5 ? half3.zy : face.y > 0.5 ? half3.xz : half3.xy;
      float id = hash(cell * 1.7 + side * 11.0);
      vec3 dark = side < 0.5 ? mix(uNear[0], uFar[0], 0.35 + 0.4 * id) : mix(uNear[0], uFar[1], 0.35 + 0.35 * id);
      vec3 lit = side < 0.5 ? mix(uFar[0], uTrim[1], 0.35 + 0.65 * id) : mix(uFar[1], uTrim[0], 0.3 + 0.7 * id);
      float tone = face.x > 0.5 ? 0.62 : face.z > 0.5 ? 0.2 : 0.9;
      tone *= mix(1.0, 0.55, smoothstep(2.0, 16.0, a));
      c = mix(dark, lit, dots(p, tone, 0.0085, 0.6));
      if (face.y < 0.5) {
        vec2 w = uv * vec2(9.0, 7.0), g = floor(w), f = fract(w) - 0.5;
        float on = step(0.52, hash(g + cell * 7.0 + side * 3.0 + floor(uTime * 0.25 + id * 9.0)));
        float pane = step(abs(f.x), 0.3) * step(abs(f.y), 0.32) * step(abs(uv.y), lim.y - 0.1);
        float far = 1.0 - smoothstep(5.0, 12.0, a);
        c = mix(c, on > 0.5 ? mix(uTrim[2], vec3(1.0), 0.25) : dark * 0.6, pane * far * (on > 0.5 ? 1.0 : 0.6));
      }
      float edge = min(lim.x - abs(uv.x), lim.y - abs(uv.y));
      float w = max(0.012, a * 1.6 * px());
      c = mix(c, mix(uInk * 0.12, uNear[2], uNight), 1.0 - smoothstep(w * 0.6, w * 1.4, edge));
      seen = a; return c;
    }
    if (next.x < next.y) { cell.x += dir.x; next.x += inv.x; } else { cell.y += dir.y; next.y += inv.y; }
  }
  return c;
}
/* One other reality, in the way it is drawn there. */
vec3 reality(float kind, vec2 q) {
  float sky = q.y + 0.5, x = q.x * 7.0, h = 0.12 + 0.42 * hash(floor(x) + kind * 31.0);
  float house = step(sky, h), lit = step(0.55, hash(floor(q * vec2(28.0, 26.0)) + kind));
  if (kind < 0.5) return mix(mix(vec3(0.96), vec3(0.08), bar(q, 0.25 + 0.5 * sky, 0.05, 0.7)), mix(vec3(0.05), vec3(0.95), lit * 0.8), house);
  if (kind < 1.5) return mix(mix(uTrim[2], vec3(1.0, 0.98, 0.9), dots(q, 0.7 * (1.0 - sky), 0.07, 0.4)), mix(uTrim[0], uTrim[2], lit), house);
  if (kind < 2.5) { vec2 g = abs(fract(q * 9.0) - 0.5); float grid = smoothstep(0.42, 0.5, max(g.x, g.y)); return mix(uNear[2], uTrim[1], max(grid * 0.6, house * (0.35 + 0.65 * lit))); }
  if (kind < 3.5) { float wash = fbm(q * 5.0 + kind); return mix(mix(vec3(0.98, 0.86, 0.9), vec3(0.62, 0.8, 0.98), smoothstep(0.3, 0.7, wash + q.y * 0.6)), mix(vec3(0.5, 0.36, 0.62), vec3(0.98, 0.8, 0.86), wash), house * 0.85); }
  return mix(mix(uTrim[0], uFar[1], bar(q, 0.5, 0.09, 0.0)), mix(uNear[2], uTrim[2], lit), house);
}
vec3 world(vec2 p) {
  float t = beat(), open = 1.0 - uOpen;
  vec2 v = p - uHeart;
  float r = length(v), a = atan(v.y, v.x), R = uReach;
  /* The seam: sky of one universe below, of the other above. */
  float up = v.y / 0.75;
  vec3 c = mix(uSky[3], up < 0.0 ? uSky[1] : uSky[2], smoothstep(0.0, 0.8, abs(up)));
  float ray = step(0.5, fract(a / PI * 11.0 + 0.04 * sin(t * 1.3)));
  c = mix(c, mix(uSky[2], uSky[3], uNight), ray * 0.45 * smoothstep(1.5, 0.1, r));
  c = mix(c, uSky[3], dots(p, 0.5 * smoothstep(1.1, 0.0, r), 0.014, 0.5) * 0.7);
  /* Both cities, straight ahead to the tear. */
  vec3 ro = vec3(0.0, 0.12 * sin(uStory * 6.0), uWalk * 2.6 + uTime * 0.05), rd = normalize(vec3(v, 0.92));
  rd.xy = rot(0.16 * sin(uStory * PI * 2.0)) * rd.xy;
  float d; vec3 b = city(ro, rd, p, d);
  if (d > 0.0) c = mix(b, c, smoothstep(6.0, 30.0, d) * 0.85);
  /* The tear. */
  float grow = open * (1.0 + 0.35 * smoothstep(0.75, 1.0, uStory));
  float jag = 0.12 * (hash(floor(a / PI * 13.0) + floor(t * 6.0) * 3.0) - 0.5) + 0.07 * sin(a * 5.0 + t * 2.0);
  float tear = r - R * 0.62 * grow * (1.0 + jag);
  if (open > 0.01) {
    float ring = R * 0.1;
    c = mix(c, uTrim[1], fill(tear - ring * 1.1 + 0.03 * R * sin(a * 3.0 + 1.0)));
    c = mix(c, uTrim[0], fill(tear - ring * 0.55));
    c = mix(c, mix(uInk * 0.1, uNear[2], uNight), fill(tear - ring * 0.12));
    float z = R * 0.5 / max(r, 1e-3);
    float hall = fract(z * 0.8 + t * 0.55), id = floor(z * 0.8 + t * 0.55), six = floor(a / PI * 3.0 + id * 0.5);
    vec3 in1 = hall < 0.5 ? mix(uTrim[2], vec3(1.0), 0.15) : mix(uTrim[0], uFar[1], hash(six + id));
    in1 = mix(in1, uTrim[1], step(0.66, hash(six * 3.0 + id * 7.0)));
    in1 = mix(in1, vec3(1.0, 0.99, 0.93), smoothstep(R * 0.42, R * 0.06, r + R * 0.05 * sin(a * 9.0 + t * 4.0)));
    in1 = mix(in1, uNear[2], dots(v, 0.42 * smoothstep(0.2 * R, 0.6 * R, r), 0.03 * R + 0.004, 0.3) * 0.55);
    c = mix(c, in1, fill(tear));
    /* Sparks of black and light that boil at its rim. */
    for (int i = 0; i < 14; i++) {
      float f = float(i), an = f * 2.399 + 0.2 * sin(t * 1.5 + f), rr = R * grow * (0.7 + 0.24 * hash(f + floor(t * 3.0) * 0.13));
      float s = R * (0.02 + 0.05 * hash(f * 3.1));
      float e = length(v - rr * vec2(cos(an), sin(an))) - s;
      c = mix(c, mod(f, 3.0) < 1.0 ? uTrim[2] : mix(uInk * 0.1, uNear[2], uNight), fill(e));
    }
    /* Threads that tie every universe to the others. */
    float web = 0.0, tie = smoothstep(0.5, 0.95, uStory);
    for (int i = 0; i < 9; i++) {
      float an = float(i) * 0.698 + 0.3 + 0.05 * sin(t * 0.6 + float(i));
      vec2 u = vec2(cos(an), sin(an));
      float along = dot(v, u), off = abs(dot(v, vec2(-u.y, u.x)) + 0.02 * R * sin(along * 14.0 / R - t * 6.0) * smoothstep(3.0, 0.0, along / R));
      web = max(web, step(R * 0.6, along) * sat((0.0022 - off) / px() + 0.5));
    }
    c = mix(c, vec3(1.0, 0.99, 0.94), web * mix(0.35, 0.9, tie));
    /* The panels. */
    float spread = 1.0 + 0.55 * smoothstep(0.05, 0.4, uStory);
    for (int i = 0; i < 6; i++) {
      float f = float(i), an = f * 1.047 + 0.5 + 0.12 * uTime * 0.25 + uStory * 1.2;
      vec2 at = R * spread * (0.98 + 0.16 * sin(f * 2.3)) * vec2(cos(an), sin(an) * 0.86);
      float there = 1.0 - sat(words(at + uHeart) * 1.6) * uCalm * 1.15;
      if (there <= 0.0) continue;
      vec2 q = rot(0.24 * sin(f * 1.9 + t * 0.35)) * (v - at) / there;
      q.x += q.y * 0.16 * sin(f * 3.0);
      vec2 s = R * vec2(0.23 + 0.07 * hash(f), 0.17 + 0.08 * hash(f + 4.0));
      float e = box(q, s), k = R * 0.028;
      c = mix(c, uTrim[1], fill(box(q + vec2(k, -k) * 0.9, s + k)));
      c = mix(c, uTrim[0], fill(box(q - vec2(k, -k) * 0.9, s + k)));
      c = mix(c, uNear[2], fill(e - k));
      c = mix(c, vec3(1.0, 0.99, 0.95), fill(e - k * 0.55));
      if (e < 0.0) { float slip = step(0.93, hash(floor(t * 5.0) + f)) * 0.08 * (hash(floor(q.y / R * 24.0) + t) - 0.5) * R; c = mix(c, reality(mod(f, 5.0), (q + vec2(slip, 0.0)) / (2.0 * s)), fill(e)); }
    }
  }
  return mix(c, mix(uSky[1], uSky[2], 0.35), words(p) * uCalm);
}
`;
