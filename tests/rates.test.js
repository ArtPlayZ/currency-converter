const test = require('node:test');
const assert = require('node:assert/strict');
const { convert, normalizeCode, RATES } = require('../rates.js');

test('converts between supported currencies', () => {
  assert.equal(convert(100, 'USD', 'EUR'), 92);
  assert.equal(convert(1, 'USD', 'RUB'), 92.5);
  assert.ok(Math.abs(convert(92, 'EUR', 'USD') - 100) < 1e-9);
});

test('normalizes codes and decimal input', () => {
  assert.equal(normalizeCode(' usd '), 'USD');
  assert.equal(convert('100,5', 'USD', 'USD'), 100.5);
});

test('returns the original amount for the same currency', () => {
  assert.equal(convert(42.5, 'USD', 'USD'), 42.5);
});

test('rejects invalid amounts and unsupported currencies', () => {
  assert.throws(() => convert(-1, 'USD', 'EUR'), /отрицательной/);
  assert.throws(() => convert(NaN, 'USD', 'EUR'), /Некорректная/);
  assert.throws(() => convert(Infinity, 'USD', 'EUR'), /Некорректная/);
  assert.throws(() => convert(1, 'USD', 'XXX'), /Неизвестная валюта/);
  assert.throws(() => convert('', 'USD', 'EUR'), /Введите сумму/);
});

test('rate table is immutable and contains the default currencies', () => {
  assert.equal(Object.isFrozen(RATES), true);
  assert.ok(RATES.USD);
  assert.ok(RATES.RUB);
});
