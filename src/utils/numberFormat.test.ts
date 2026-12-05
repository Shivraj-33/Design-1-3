import test from 'node:test';
import assert from 'node:assert/strict';
import { parseCountNumber, formatCountValue } from './numberFormat';

test('parseCountNumber correctly parses plain numbers', () => {
  const res = parseCountNumber(64);
  assert.equal(res.prefix, '');
  assert.equal(res.numericValue, 64);
  assert.equal(res.suffix, '');
});

test('parseCountNumber correctly parses numbers with text suffix', () => {
  const res = parseCountNumber('18 Years');
  assert.equal(res.prefix, '');
  assert.equal(res.numericValue, 18);
  assert.equal(res.suffix, ' Years');
});

test('parseCountNumber correctly parses numbers with comma and plus suffix', () => {
  const res = parseCountNumber('3,420+');
  assert.equal(res.prefix, '');
  assert.equal(res.numericValue, 3420);
  assert.equal(res.suffix, '+');
});

test('parseCountNumber handles non-numeric strings gracefully', () => {
  const res = parseCountNumber('NAAC A++');
  assert.equal(res.numericValue, null);
  assert.equal(res.suffix, 'NAAC A++');
});

test('formatCountValue formats numbers with commas, prefix, and suffix', () => {
  assert.equal(formatCountValue('', 3420, '+'), '3,420+');
  assert.equal(formatCountValue('', 18, ' Years'), '18 Years');
  assert.equal(formatCountValue('$', 500, ''), '$500');
});
