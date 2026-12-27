/**
 * What every world's shader starts with. A world is one drawing in code: a fragment shader
 * whose main job is `vec3 world(vec2 p)`, for a point p measured in screen heights from the
 * middle of the view, y up. Its colours are the world's own tokens in scenes.css.
 */
export const common = /* glsl */ `#version 300 es
precision highp float;
uniform vec2 uSize;      // the canvas, in pixels
uniform float uTime;     // seconds
uniform float uStory;    // 0 at the door … 1 at the end of the walk
uniform float uWalk;     // how far you have walked
uniform vec2 uHeart;     // where the heart of the scene is, in the units of p
uniform float uReach;    // the size of the heart, in the units of p
uniform float uHorizon;  // the horizon, in the units of p
uniform float uOpen;     // 1: only the open landscape
uniform float uNight;    // 1 in the dark
uniform float uUpright;  // 1 when the words stand above the heart instead of beside it
uniform float uCalm;     // how much the drawing steps back behind words
uniform float uFoot;     // 1 when words stand along the bottom too
uniform vec3 uSky[4];
uniform vec3 uGround[2];
uniform vec3 uWater[2];
uniform vec3 uNear[3];
uniform vec3 uTrim[3];
uniform vec3 uFar[2];
uniform vec3 uHaze;
uniform vec3 uGlow;
uniform vec3 uAccent;
uniform vec3 uInk;
uniform vec4 uBody[6];   // moving bodies, worked out outside the shader
uniform vec4 uTrail[48];
out vec4 outColour;

#define PI 3.14159265
#define sat(x) clamp(x, 0.0, 1.0)
mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
float hash(float n) { return fract(sin(n * 127.1) * 43758.5453); }
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec2 hash2(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { v += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= 0.5; } return v; }
float box(vec2 p, vec2 b) { vec2 d = abs(p) - b; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
float hexagon(vec2 p, float r) { p = abs(p); return max(p.x * 0.866 + p.y * 0.5, p.y) - r; }
float segment(vec2 p, vec2 a, vec2 b) { vec2 q = p - a, d = b - a; return length(q - d * sat(dot(q, d) / dot(d, d))); }
float px() { return 1.0 / uSize.y; }
/** 1 inside, 0 outside, one pixel soft. */
float fill(float d) { return sat(0.5 - d / (1.5 * px())); }
float line(float d, float w) { return sat((w - abs(d)) / (1.2 * px()) + 0.5); }
/** 1 between a and d, with soft ends from a to b and from c to d. */
float act(float a, float b, float c, float d) { return smoothstep(a, b, uStory) * (1.0 - smoothstep(c, d, uStory)); }
vec3 skyAt(float y) {
  // y: 0 at the horizon, 1 at the top of the view
  vec3 c = mix(uSky[3], uSky[2], smoothstep(0.0, 0.22, y));
  c = mix(c, uSky[1], smoothstep(0.16, 0.6, y));
  return mix(c, uSky[0], smoothstep(0.5, 1.15, y));
}
/** Where words stand: 1 under them, 0 at the heart. */
float words(vec2 p) {
  float beside = smoothstep(uHeart.x - uReach * 0.75, uHeart.x - uReach * 2.3, p.x);
  float above = smoothstep(uHeart.y + uReach * 0.95, uHeart.y + uReach * 1.8, p.y);
  float below = uFoot * smoothstep(mix(-0.12, 0.02, uUpright), mix(-0.3, -0.16, uUpright), p.y);
  return max(mix(beside, above, uUpright), below * 0.9);
}
vec3 world(vec2 p);
void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * uSize) / uSize.y;
  vec3 c = world(p);
  c += (hash(gl_FragCoord.xy) - 0.5) / 160.0;
  outColour = vec4(c, 1.0);
}
`;
