/**
 * Hextech. One city on two levels. Above, gilded towers, domes and airships in evening light;
 * below the cliff, pipes, fumes and green lamps. Between them hangs a crystal, held by gears,
 * whose blue arcs are the invention that ties the two together and could tear them apart.
 * You go down on the way and come up again at the end, where its light opens the sky.
 * Painted: brush marks and few colours, no outlines.
 */
export const hextech = /* glsl */ `
#define GOLD uTrim[0]
#define BLUE uTrim[2]
vec3 gold(float k) { return mix(mix(uNear[1], GOLD * 0.62, smoothstep(0.0, 0.5, k)), mix(GOLD, vec3(1.0, 0.95, 0.8), smoothstep(0.8, 1.2, k)), smoothstep(0.35, 0.8, k)); }
const float CLIFF = 7.0;
const float LOW = -6.5;
struct Mark { float t; vec3 n; vec3 q; float kind; };
void keep(inout Mark m, float t, vec3 n, vec3 q, float kind) { if (t > 0.05 && t < m.t) { m.t = t; m.n = n; m.q = q; m.kind = kind; } }
void block(inout Mark m, vec3 o, vec3 d, vec3 mid, vec3 half3, float kind) {
  vec3 i = 1.0 / d, n = i * (o - mid), k = abs(i) * half3, t1 = -n - k, t2 = -n + k;
  float a = max(max(t1.x, t1.y), t1.z), b = min(min(t2.x, t2.y), t2.z);
  if (a > b || b < 0.0) return;
  vec3 face = step(t1.yzx, t1.xyz) * step(t1.zxy, t1.xyz);
  keep(m, a, -sign(d) * face, (o + d * a - mid) / half3, kind);
}
/* A round tower: a wall, and on it a dome (roof 0) or a spire. */
void tower(inout Mark m, vec3 o, vec3 d, vec2 at, float r, float low, float high, float roof, float kind) {
  vec2 q = o.xz - at; float A = dot(d.xz, d.xz), B = dot(q, d.xz), C = dot(q, q) - r * r, D = B * B - A * C;
  if (D > 0.0) { float t = (-B - sqrt(D)) / A, y = o.y + d.y * t; if (y > low && y < high) { vec3 h = o + d * t; vec3 n = vec3((h.xz - at) / r, 0.0).xzy; keep(m, t, n, vec3(atan(n.z, n.x), (y - low) / (high - low) * 2.0 - 1.0, 0.0), kind); } }
  if (roof < 0.5) { vec3 e = o - vec3(at.x, high, at.y); float b = dot(e, d), c = dot(e, e) - r * r * 1.1, g = b * b - c; if (g > 0.0) { float t = -b - sqrt(g); vec3 h = e + d * t; if (h.y > 0.0) keep(m, t, normalize(h), h, 2.0); } }
  else { float tall = r * mix(6.5, 0.9, step(4.0, kind)), k = r * 1.08 / tall; vec3 e = o - vec3(at.x, high + tall, at.y); float k2 = k * k, A2 = dot(d.xz, d.xz) - k2 * d.y * d.y, B2 = dot(e.xz, d.xz) - k2 * e.y * d.y, C2 = dot(e.xz, e.xz) - k2 * e.y * e.y, D2 = B2 * B2 - A2 * C2;
    if (D2 > 0.0) { float t = (-B2 - sqrt(D2)) / A2; vec3 h = e + d * t; if (h.y < 0.0 && h.y > -tall) keep(m, t, normalize(vec3(h.x, k * length(h.xz), h.z)), h, max(kind, 3.0)); } }
}
/* Both cities, in one walk across the plan. */
Mark cities(vec3 o, vec3 d, out vec2 where) {
  Mark m = Mark(99.0, vec3(0.0), vec3(0.0), 0.0);
  vec2 cell = floor(o.xz), dir = sign(d.xz), inv = 1.0 / max(abs(d.xz), 1e-4), next = (dir * (cell - o.xz) + max(dir, 0.0)) * inv;
  for (int i = 0; i < 36; i++) {
    float a = hash(cell), b = hash(cell + 17.0), e = hash(cell + 41.0); vec2 mid = cell + 0.5;
    if (cell.y >= CLIFF) {
      float rise = min((cell.y - CLIFF) * 0.13, 1.7), h = 0.35 + 0.9 * a * a + (cell.y - CLIFF < 1.0 ? -0.2 : 0.0);
      block(m, o, d, vec3(mid.x, (LOW + rise) * 0.5, mid.y), vec3(0.5, (rise - LOW) * 0.5, 0.5), 4.0);
      block(m, o, d, vec3(mid.x, rise + h * 0.5, mid.y), vec3(0.4, h * 0.5, 0.4), 0.0);
      block(m, o, d, vec3(mid.x, rise + h + 0.12, mid.y), vec3(0.26, 0.14 + 0.3 * e, 0.26), 0.0);
      if (b > 0.4) tower(m, o, d, mid + (vec2(a, e) - 0.5) * 0.24, 0.1 + 0.16 * e * e, rise, rise + h + 0.35 + 1.1 * b * e + 1.5 * step(0.86, a), step(0.62, a), 1.0);
    } else if (cell.y > 1.0) {
      float h = 0.7 + 2.3 * a * b + 0.5 * e, lean = 0.1 * (b - 0.5);
      block(m, o, d, vec3(mid.x + lean, LOW + h * 0.5, mid.y), vec3(0.42, h * 0.5, 0.42), 5.0);
      block(m, o, d, vec3(mid.x - lean, LOW + h + 0.14, mid.y + lean), vec3(0.3, 0.32 * e + 0.04, 0.3), 5.0);
      if (e > 0.6) tower(m, o, d, mid + 0.22 * sign(b - 0.5), 0.07, LOW + h, LOW + h + 0.8 + a, 1.0, 5.0);
    }
    where = cell;
    if (m.t < min(next.x, next.y) + 1e-3) break;
    if (next.x < next.y) { cell.x += dir.x; next.x += inv.x; } else { cell.y += dir.y; next.y += inv.y; }
    if (cell.y < -2.0 || cell.y > 34.0) break;
  }
  return m;
}
float gear(vec2 v, float r, float teeth, float turn) {
  float a = atan(v.y, v.x) + turn, l = length(v);
  float t = smoothstep(-0.35, 0.35, sin(a * teeth)) * r * 0.1;
  float d = l - r - t, hole = r * 0.74 - l;
  d = max(d, hole);
  float s = abs(fract(a / PI * 2.5) - 0.5) / 2.5 * PI * l - r * 0.05;
  d = min(d, max(s, l - r * 0.8)); d = min(d, l - r * 0.2);
  return max(d, r * 0.09 - l);
}
/* Lightning from one point to another. */
float arc(vec2 p, vec2 a, vec2 b, float seed) {
  vec2 d = b - a; float l = length(d); vec2 u = d / l, v = p - a; float x = dot(v, u) / l, y = dot(v, vec2(-u.y, u.x)) / l;
  float bend = (noise(vec2(x * 5.0 + seed, floor(uTime * 9.0) + seed)) - 0.5) * 0.34 + (noise(vec2(x * 17.0, floor(uTime * 14.0) + seed * 3.0)) - 0.5) * 0.12;
  float off = abs(y - bend * sin(sat(x) * PI)) * l;
  return step(0.0, x) * step(x, 1.0) * (sat((0.0014 - off) / px() + 0.5) + 0.0026 / (off + 0.004));
}
vec3 world(vec2 p0) {
  float open = 1.0 - uOpen;
  /* The brush. */
  float grit = noise(p0 * vec2(90.0, 34.0) + 4.0);
  vec2 p = p0 + (vec2(noise(p0 * 42.0), noise(p0 * 42.0 + 9.0)) - 0.5) * 0.0055;
  /* Down into the lower city, and up again. */
  float down = smoothstep(0.08, 0.42, uStory) * (1.0 - smoothstep(0.74, 0.96, uStory));
  vec3 fume = mix(vec3(0.16, 0.62, 0.4), uFar[1], 0.2), pit = mix(uNear[2], vec3(0.02, 0.1, 0.09), 0.5);
  vec3 o = vec3(uWalk * 0.45 + 0.5, mix(1.5, LOW + 2.5, down), -0.6), d = normalize(vec3(p.x, p.y - uHorizon + 0.06 * down, 0.95));
  vec3 toSun = normalize(vec3(-0.75, 0.34, -0.42)), warm = mix(vec3(1.0, 0.66, 0.32), mix(uSky[3], vec3(1.0), 0.3), mix(0.45, 0.12, uNight));
  /* Evening sky, clouds and airships. */
  float y = p.y - uHorizon; vec3 c = skyAt(max(y, 0.0) * 0.9);
  float cloud = fbm(vec2(p.x * 1.5 - uTime * 0.008, y * 4.2 + down));
  c = mix(c, warm, smoothstep(0.4, 0.85, cloud) * 0.55 * smoothstep(0.75, 0.0, y));
  c += warm * exp(-length((p - vec2(uHeart.x - 0.35, uHorizon + 0.05)) * vec2(0.7, 1.9)) * 3.0) * mix(0.15, 0.62, uNight);
  for (int i = 0; i < 3; i++) {
    float f = float(i); vec2 at = vec2(mod(f * 0.83 + uTime * (0.006 + 0.003 * f) + 0.5, 2.6) - 1.3, uHorizon + 0.36 + 0.09 * f + 0.008 * sin(uTime * 0.4 + f) + down * 1.4); float s = 0.045 - 0.009 * f;
    vec2 v = (p - at) / s; float e = length(v * vec2(0.42, 1.0)) - 0.62; e = min(e, box(v - vec2(0.0, -0.82), vec2(0.42, 0.1))); e = min(e, max(abs(v.x + 1.35) - 0.2, abs(v.y) - 0.5 + (v.x + 1.35) * 0.6));
    c = mix(c, mix(mix(uFar[0], uNear[1], 0.5), gold(0.85), smoothstep(-0.3, 0.7, v.y) * 0.8), fill(e * s) * 0.95);
  }
  /* The cities. */
  vec2 cell; Mark m = cities(o, d, cell);
  float depth = m.t; vec3 at = o + d * min(m.t, 40.0);
  if (m.t < 98.0) {
    float id = hash(cell + 5.0), sunlit = max(dot(m.n, toSun), 0.0), skylit = 0.5 + 0.5 * m.n.y; vec3 col;
    if (m.kind < 3.5) {
      vec3 stone = mix(vec3(0.93, 0.83, 0.66), vec3(0.62, 0.55, 0.54), id), shade = mix(vec3(0.2, 0.17, 0.3), mix(vec3(0.62, 0.5, 0.5), uSky[2], 0.3), 0.75 * (1.0 - uNight));
      if (m.kind > 2.5) stone = mix(gold(0.8), vec3(0.24, 0.5, 0.52), step(0.5, id)); else if (m.kind > 1.5) stone = gold(0.85);
      col = mix(shade, stone, 0.06 + 0.26 * skylit) + mix(stone, warm, 0.45) * sunlit * mix(0.62, 1.25, uNight);
      if (m.kind < 1.5 && abs(m.n.y) < 0.5) {
        vec2 w = m.kind < 0.5 ? vec2((abs(m.n.x) > 0.5 ? m.q.z : m.q.x) * 2.5, at.y * 6.0) : vec2(m.q.x * 2.4, at.y * 6.0), g = floor(w), e = fract(w) - 0.5;
        float win = smoothstep(0.2, 0.14, abs(e.x)) * smoothstep(0.36, 0.3, abs(e.y + 0.12 * e.x * e.x)) * step(0.42, hash(g + cell * 3.0)) * smoothstep(20.0, 7.0, depth);
        col = mix(col, mix(vec3(1.0, 0.84, 0.5), uNear[0], 0.55 * (1.0 - uNight)), win * 0.92);
        col = mix(col, gold(0.7 + 0.3 * sunlit), smoothstep(0.93, 0.97, abs(m.q.y)) * 0.75);
      }
      col = mix(col, warm, (1.0 - exp(-max(depth - 6.0, 0.0) * 0.06)) * 0.7);
    } else if (m.kind < 4.5) {
      /* The cliff, its arches and its pipes. */
      float dp = sat(-at.y / -LOW); vec2 w = vec2(fract(at.x * 0.5) - 0.5, at.y + 2.6); float vault = length(vec2(w.x * 2.0, max(w.y, 0.0))) - 0.72;
      col = mix(mix(uNear[0], uNear[1], 0.4), pit, sat(dp * 1.6)) * (0.8 + 0.5 * fbm(at.xy * vec2(2.0, 3.0)));
      col += warm * 0.3 * smoothstep(0.35, 0.0, -at.y);
      col = mix(col, mix(pit * 0.6, fume, 0.3 * smoothstep(0.5, -2.5, w.y)), smoothstep(0.02, -0.02, vault));
      col = mix(col, gold(0.5), smoothstep(0.05, 0.02, abs(vault - 0.05)) * 0.7 * step(LOW + 0.6, at.y));
      col = mix(col, gold(0.75), smoothstep(-0.14, -0.1, at.y));
      float pipe = abs(fract(at.x * 0.5 + 0.03) - 0.06) / 0.05; col = mix(col, mix(pit, gold(0.6), 1.0 - pipe * pipe), step(pipe, 1.0) * 0.9 * step(at.y, -0.3));
      if (m.n.y > 0.5) col = mix(uFar[1], warm, 0.4);
    } else {
      vec3 rust = mix(mix(vec3(0.3, 0.17, 0.2), fume * 0.45, id), pit, 0.35);
      col = rust * (0.5 + 0.5 * skylit) + fume * 0.28 * (0.3 + 0.7 * max(m.n.x, 0.0)) + fume * 0.2 * max(m.n.y, 0.0);
      if (abs(m.n.y) < 0.5) {
        vec2 w = vec2((abs(m.n.x) > 0.5 ? m.q.z : m.q.x) * 2.0, at.y * 4.6), g = floor(w), e = fract(w) - 0.5; float k = hash(g + cell * 7.0);
        vec3 lamp = k < 0.6 ? vec3(0.42, 1.0, 0.6) : k < 0.8 ? vec3(1.0, 0.34, 0.62) : vec3(1.0, 0.7, 0.34);
        float win = smoothstep(0.3, 0.22, abs(e.x)) * smoothstep(0.3, 0.22, abs(e.y)) * step(0.46, hash(g + cell * 3.0 + 2.0));
        col = mix(col, lamp, win * (0.75 + 0.25 * sin(uTime * 3.0 + k * 40.0) * step(0.93, k))) + lamp * 0.16 * exp(-length(e) * 3.0) * step(0.46, hash(g + cell * 3.0 + 2.0));
      }
    }
    c = col;
  }
  /* Fumes gather between the houses of the lower city. */
  float mist = sat((-1.2 - at.y) / 4.6) * (1.0 - exp(-min(depth, 24.0) * 0.12));
  c = mix(c, fume * (0.55 + 0.5 * fbm(vec2(p.x * 2.2 + uTime * 0.02, p.y * 3.0 - uTime * 0.03))), sat(mist * 1.15));
  /* The invention. */
  vec2 v = p0 - uHeart; float R = uReach, r = length(v);
  if (open > 0.0) {
    float beam = smoothstep(0.84, 0.98, uStory);
    vec3 blue = BLUE, hot = mix(blue, vec3(1.0), 0.75);
    c += blue * open * (0.05 * R / (r + 0.12 * R)) * (1.0 + 0.12 * sin(uTime * 5.0));
    if (beam > 0.0) { float w = R * 0.24 * (1.0 + 0.1 * noise(vec2(p0.y * 6.0 - uTime * 3.0, 1.0))), b = smoothstep(w, 0.0, abs(v.x)) * step(0.0, v.y); c = mix(c, hot, b * beam * 0.9); c += blue * beam * exp(-abs(v.x) / R * 2.2) * 0.55 * smoothstep(-0.3, 0.2, v.y);
      for (int i = 0; i < 4; i++) { float f = float(i); vec2 e = vec2(v.x, (v.y - R * (0.6 + 0.5 * f) - 0.02 * sin(uTime + f)) * 4.2); c += hot * beam * smoothstep(0.012, 0.0, abs(length(e) - R * (0.42 + 0.1 * f))) * 0.7 * step(0.0, v.y); } }
    /* The gears that hold it, seen a little from the side. */
    float an1 = atan(v.y, v.x) + uTime * 0.05 + uStory * 5.0, cog = smoothstep(-0.35, 0.35, sin(an1 * 36.0)) * R * 0.045;
    float d1 = max(r - R * 0.86 - cog, R * 0.79 - r); d1 = min(d1, abs(r - R * 0.7) - R * 0.012);
    d1 = min(d1, max(abs(fract(an1 / PI * 3.0) - 0.5) / 3.0 * PI * r - R * 0.014, max(r - R * 0.8, R * 0.7 - r)));
    float d2 = gear(v - R * vec2(0.86, 0.6), R * 0.2, 12.0, -uTime * 0.2 - uStory * 20.0), d3 = gear(v - R * vec2(-0.8, -0.68), R * 0.25, 14.0, -uTime * 0.16 - uStory * 17.0 + 0.1);
    float d = min(d1, min(d2, d3));
    float shine = 0.45 + 0.4 * dot(normalize(v + 1e-4), normalize(vec2(-0.6, 0.8))) + 0.22 * grit + 0.12 * sin(atan(v.y, v.x) * 6.0);
    c = mix(c, uNear[2], fill(d - R * 0.018) * open * 0.85); c = mix(c, gold(shine) + blue * 0.3 * smoothstep(R, R * 0.5, r), fill(d) * open);
    /* The crystal: cut faces around an axis, turning. */
    float turn = uTime * 0.35 + uStory * 7.0; vec2 k = v / (R * 0.46); float body = max(abs(k.x) * 0.92 + abs(k.y) * 0.62 - 0.62, abs(k.x) - 0.42) ;
    if (body < 0.0) {
      float width = 0.42 * sat((0.62 - abs(k.y) * 0.62) / 0.3864), x = asin(clamp(k.x / max(width, 1e-3), -1.0, 1.0)) + turn, face = floor(x / PI * 3.0), in1 = fract(x / PI * 3.0);
      float upper = step(abs(k.y), 0.38), t = hash(face + 3.0 * upper + sign(k.y) * (1.0 - upper)); float side = 0.5 + 0.5 * cos((face + 0.5) * PI / 3.0 - turn + 0.7);
      vec3 gem = mix(mix(uNear[1], blue, 0.55), hot, 0.15 + 0.75 * side * side + 0.2 * t); gem = mix(gem, vec3(1.0), smoothstep(0.06, 0.0, min(in1, 1.0 - in1)) * 0.55 + smoothstep(0.025, 0.0, abs(abs(k.y) - 0.38)) * 0.5);
      gem += hot * 0.5 * exp(-dot(k, k) * 7.0) * (1.0 + 0.3 * sin(uTime * 7.0));
      c = mix(c, gem, fill(body * R * 0.46) * open);
    }
    c += blue * 0.05 * smoothstep(0.5, 0.0, abs(body)) * open;
    /* Arcs. */
    float bolt = 0.0; for (int i = 0; i < 5; i++) { float f = float(i), an = hash(f + floor(uTime * 2.2 + f * 0.31)) * 2.0 * PI; vec2 u = vec2(cos(an), sin(an)); bolt += arc(v, u * R * 0.2, u * R * 0.8, f * 7.0) * step(0.28, hash(f * 3.0 + floor(uTime * 5.0))); }
    c += mix(blue, vec3(1.0), 0.45) * bolt * open * 0.85;
  }
  /* Few colours, laid on by brush. */
  c = mix(c, floor(c * 13.0 + grit) / 13.0, 0.42);
  c *= 0.96 + 0.08 * grit;
  return mix(c, mix(mix(uSky[1], uSky[2], 0.3), mix(uNear[2], fume, 0.12), down * uNight * 0.7), words(p0) * uCalm * 0.85);
}
`;
