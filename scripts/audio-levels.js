/**
 * How loud every recording is, eight times a second.
 *
 * The listening room draws the wave of an episode from this, and lets the light
 * on its cover follow the voice. One character per value, 0 to z (base 36), in
 * public/audio/levels/<name of the recording>.txt.
 *
 * Run it after a recording is added or changed: node scripts/audio-levels.js
 * It needs ffmpeg on the computer. A recording without a file still plays; its
 * wave stays a line.
 */
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const PER_SECOND = 8;
const RATE = 8000;
const from = path.join(__dirname, '..', 'public', 'audio');
const to = path.join(from, 'levels');
fs.mkdirSync(to, { recursive: true });

for (const file of fs.readdirSync(from).filter((name) => /\.(m4a|mp3)$/.test(name))) {
  const { stdout, status, error } = spawnSync(
    'ffmpeg',
    ['-v', 'error', '-i', path.join(from, file), '-ac', '1', '-ar', String(RATE), '-f', 's16le', '-'],
    { maxBuffer: 1 << 28 },
  );
  if (status !== 0) throw error ?? new Error(`ffmpeg could not read ${file}`);

  const samples = new Int16Array(stdout.buffer, stdout.byteOffset, stdout.length >> 1);
  const step = RATE / PER_SECOND;
  const loudness = [];
  for (let start = 0; start < samples.length; start += step) {
    const part = samples.subarray(start, start + step);
    loudness.push(Math.sqrt(part.reduce((sum, value) => sum + value * value, 0) / part.length));
  }
  // The loudest moments of a voice are rare: 98 of 100 values fit below the top.
  const top = [...loudness].sort((a, b) => a - b)[Math.floor(loudness.length * 0.98)] || 1;
  const text = loudness.map((value) => Math.round(Math.min(1, value / top) * 35).toString(36)).join('');
  fs.writeFileSync(path.join(to, file.replace(/\.\w+$/, '.txt')), text);
  console.log(`${file}: ${loudness.length} values`);
}
