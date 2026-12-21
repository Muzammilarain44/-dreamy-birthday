import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { birthdayConfig as cfg } from '../src/config/birthdayConfig.js';

test('name is empty by default (universal template)', () => {
  assert.equal(cfg.name, '');
});

test('all 10 scene messages and buttons are configured', () => {
  const requiredMessages = [
    'opening', 'gift', 'flowerRain', 'cake', 'galleryTitle',
    'letter', 'bloom', 'celebration', 'final', 'finalSub',
  ];
  for (const key of requiredMessages) assert.ok(cfg.messages[key], `missing messages.${key}`);
  assert.ok(cfg.messages.letterParagraphs.length >= 2);
  for (const key of ['openInvitation', 'openGift', 'celebrate', 'blowCandles', 'celebrateAgain', 'experienceAgain']) {
    assert.ok(cfg.buttons[key], `missing buttons.${key}`);
  }
});

test('gallery has at least 5 images with captions and files on disk', () => {
  assert.ok(cfg.gallery.length >= 5);
  for (const item of cfg.gallery) {
    assert.ok(item.caption);
    assert.ok(item.alt);
    assert.ok(existsSync(new URL(`../public${item.image}`, import.meta.url)), `missing ${item.image}`);
  }
});

test('background music and all 8 sound effects exist on disk', () => {
  assert.ok(existsSync(new URL(`../public${cfg.audio.background}`, import.meta.url)));
  const sounds = Object.values(cfg.audio.sounds);
  assert.equal(sounds.length, 8);
  for (const src of sounds) assert.ok(existsSync(new URL(`../public${src}`, import.meta.url)), `missing ${src}`);
});

test('theme colours are valid hex values', () => {
  for (const [key, value] of Object.entries(cfg.colors)) {
    assert.match(value, /^#[0-9A-Fa-f]{6}$/, `colors.${key}`);
  }
});

test('all 10 scene background images exist on disk', () => {
  const bgs = Object.values(cfg.backgrounds);
  assert.equal(bgs.length, 10);
  for (const src of bgs) assert.ok(existsSync(new URL(`../public${src}`, import.meta.url)), `missing ${src}`);
});

test('exactly 10 scene components exist', () => {
  const scenes = readdirSync(new URL('../src/scenes', import.meta.url)).filter((f) => /^Scene\d\d\.jsx$/.test(f));
  assert.equal(scenes.length, 10);
});
