import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CLUB_INFO,
  REAL_TESTIMONIALS,
  buildWhatsAppUrl,
  buildGoogleMapsSearchUrl,
  buildGoogleMapsEmbedUrl,
  formatPtBrDecimal,
  wrapIndex,
  easeOutCubic,
} from './clubData';

test('contains exact club factual metadata without invented reviews', () => {
  assert.equal(CLUB_INFO.ratingValue, 5.0);
  assert.equal(CLUB_INFO.reviewCount, 11);
  assert.equal(CLUB_INFO.street, 'Rua Comendador Azevedo, 185');
  assert.equal(CLUB_INFO.zip, '90220-150');
  assert.equal(CLUB_INFO.phoneDisplay, '(51) 99553-3716');
  assert.equal(REAL_TESTIMONIALS.length, 4);
});

test('buildWhatsAppUrl returns clean direct link or encoded text query', () => {
  assert.equal(buildWhatsAppUrl(), 'https://wa.me/555199553716');
  assert.equal(buildWhatsAppUrl('   '), 'https://wa.me/555199553716');
  assert.equal(
    buildWhatsAppUrl('Olá! Quero conhecer o Volx Padel.'),
    'https://wa.me/555199553716?text=Ol%C3%A1!%20Quero%20conhecer%20o%20Volx%20Padel.',
  );
});

test('buildGoogleMapsSearchUrl encodes address cleanly', () => {
  const url = buildGoogleMapsSearchUrl();
  assert.ok(url.startsWith('https://www.google.com/maps/search/?api=1&query='));
  assert.ok(url.includes('Rua%20Comendador%20Azevedo'));
  assert.ok(url.includes('90220-150'));
});

test('buildGoogleMapsEmbedUrl returns null without key and valid place embed URL with key', () => {
  assert.equal(buildGoogleMapsEmbedUrl(undefined), null);
  assert.equal(buildGoogleMapsEmbedUrl(''), null);
  assert.equal(buildGoogleMapsEmbedUrl('   '), null);

  const url = buildGoogleMapsEmbedUrl('test-key-123');
  assert.ok(url !== null);
  const parsed = new URL(url);
  assert.equal(parsed.origin + parsed.pathname, 'https://www.google.com/maps/embed/v1/place');
  assert.equal(parsed.searchParams.get('key'), 'test-key-123');
  assert.equal(parsed.searchParams.get('language'), 'pt-BR');
  assert.equal(parsed.searchParams.get('region'), 'BR');
  assert.equal(parsed.searchParams.get('zoom'), '16');
  assert.ok(parsed.searchParams.get('q')?.includes('Porto Alegre'));
});

test('formatPtBrDecimal formats Portuguese comma decimals', () => {
  assert.equal(formatPtBrDecimal(5, 1), '5,0');
  assert.equal(formatPtBrDecimal(4.85, 1), '4,9');
  assert.equal(formatPtBrDecimal(11, 0), '11');
});

test('wrapIndex cycles safely forwards and backwards', () => {
  assert.equal(wrapIndex(0, 1, 4), 1);
  assert.equal(wrapIndex(3, 1, 4), 0);
  assert.equal(wrapIndex(0, -1, 4), 3);
  assert.equal(wrapIndex(1, -5, 4), 0);
  assert.equal(wrapIndex(0, 1, 0), 0);
});

test('easeOutCubic clamps bounds and accelerates early', () => {
  assert.equal(easeOutCubic(-0.5), 0);
  assert.equal(easeOutCubic(0), 0);
  assert.equal(easeOutCubic(1), 1);
  assert.equal(easeOutCubic(1.5), 1);
  assert.ok(easeOutCubic(0.5) > 0.5);
});
