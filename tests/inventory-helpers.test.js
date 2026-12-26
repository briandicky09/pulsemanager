const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadHelpers() {
  const source = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
  const start = source.indexOf('const DEFAULT_INVENTORY_DATA =');
  const end = source.indexOf('// STOCK MOVEMENT HISTORY');
  assert.ok(start >= 0 && end > start, 'Expected helper definitions in app.js');

  const snippet = source.slice(start, end);
  const context = {
    localStorage: {
      getItem: () => null,
      setItem: () => {},
      removeItem: () => {},
    },
    setTimeout: () => 0,
    console,
  };
  vm.createContext(context);
  vm.runInContext(
    `${snippet}\nthis.__exports = { sanitizeText, normalizeInventoryName, inferInventoryMeta };`,
    context,
  );
  return context.__exports;
}

const { sanitizeText, normalizeInventoryName, inferInventoryMeta } = loadHelpers();

describe('sanitizeText', () => {
  test('escapes HTML metacharacters against stored XSS', () => {
    assert.equal(
      sanitizeText(`<img src=x onerror="alert('1')">&`),
      '&lt;img src=x onerror=&quot;alert(&#39;1&#39;)&quot;&gt;&amp;',
    );
  });

  test('coerces null and undefined to empty string', () => {
    assert.equal(sanitizeText(null), '');
    assert.equal(sanitizeText(undefined), '');
  });
});

describe('normalizeInventoryName', () => {
  test('lowercases, strips punctuation, and collapses whitespace', () => {
    assert.equal(normalizeInventoryName('  Biji-Kopi,  Arabika!! '), 'biji kopi arabika');
  });
});

describe('inferInventoryMeta', () => {
  test('returns exact catalog entry ignoring case and punctuation', () => {
    const meta = inferInventoryMeta('susu segar!');
    assert.equal(meta.nama, 'Susu Segar');
    assert.equal(meta.satuan, 'Liter');
  });

  test('resolves known aliases to their catalog metadata', () => {
    const meta = inferInventoryMeta('Daging Wagyu A5');
    assert.equal(meta.nama, 'Daging Sapi');
    assert.equal(meta.kategori, 'Protein Hewani');
  });

  test('falls back to Lainnya for unknown inventory labels', () => {
    const meta = inferInventoryMeta('Bubuk Matcha');
    assert.deepEqual({ ...meta }, {
      nama: 'Bubuk Matcha',
      kategori: 'Lainnya',
      satuan: 'KG',
      status: 'Tersedia',
      jumlah: 0,
    });
  });
});
