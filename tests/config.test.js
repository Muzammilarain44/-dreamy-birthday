import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { letterConfig as cfg } from '../src/config/letterConfig.js';

test('passkey is 4 digits', () => {
  assert.match(cfg.passkey, /^[0-9]{4}$/);
});

test('all artwork and photos exist on disk', () => {
  const files = [...Object.values(cfg.images), ...cfg.photos.map((p) => p.src)];
  assert.ok(cfg.photos.length >= 6);
  for (const src of files) {
    assert.ok(existsSync(new URL(`../public${src}`, import.meta.url)), `missing ${src}`);
  }
});

test('letter and texts are configured', () => {
  assert.ok(cfg.letter.length >= 4);
  for (const key of ['giftText', 'introTitle', 'quote', 'finalText']) {
    assert.ok(cfg[key].length > 0, key);
  }
});

test('audio files exist on disk', () => {
  for (const src of [cfg.audio.music, cfg.audio.sparkle, cfg.audio.envelope]) {
    assert.ok(existsSync(new URL(`../public${src}`, import.meta.url)), `missing ${src}`);
  }
});
