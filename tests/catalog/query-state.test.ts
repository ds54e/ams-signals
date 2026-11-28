import assert from 'node:assert/strict';
import test from 'node:test';
import { catalogUrl, emptyCatalogQuery, normalizeCatalogQuery, parseCatalogQuery, serializeCatalogQuery } from '../../src/lib/catalog-query.ts';

const stages = ['design', 'simulation', 'verification'];

test('parse reads q, a valid scope and dev=assisted', () => {
  assert.deepEqual(parseCatalogQuery('?q=ai+design&scope=design&dev=assisted', stages), { q: 'ai design', scope: 'design', dev: 'assisted' });
  assert.deepEqual(parseCatalogQuery('q=%EF%BC%A1%EF%BC%A9', stages), { q: 'ＡＩ', scope: '', dev: '' });
  assert.deepEqual(parseCatalogQuery('', stages), emptyCatalogQuery);
  assert.deepEqual(parseCatalogQuery('?q=a&q=b', stages), { q: 'a', scope: '', dev: '' });
});

test('parse drops empty, whitespace-only and invalid values', () => {
  assert.deepEqual(parseCatalogQuery('?q=&scope=&dev=', stages), emptyCatalogQuery);
  assert.deepEqual(parseCatalogQuery('?q=%20%E3%80%80&scope=Design&dev=Assisted', stages), emptyCatalogQuery);
  assert.deepEqual(parseCatalogQuery('?scope=control&dev=runtime', stages), emptyCatalogQuery);
  assert.deepEqual(parseCatalogQuery('?q=%20pll%20', stages), { q: 'pll', scope: '', dev: '' });
});

test('scope is validated against the domain stages only', () => {
  assert.equal(parseCatalogQuery('?scope=control', ['control', 'analysis']).scope, 'control');
  assert.equal(parseCatalogQuery('?scope=control', stages).scope, '');
  assert.equal(normalizeCatalogQuery({ scope: 'design' }, []).scope, '');
});

test('serialize is canonical, ordered q, scope, dev, and empty when unfiltered', () => {
  assert.equal(serializeCatalogQuery(emptyCatalogQuery, stages), '');
  assert.equal(serializeCatalogQuery({ q: '', scope: 'design', dev: '' }, stages), '?scope=design');
  assert.equal(serializeCatalogQuery({ q: 'ai', scope: 'design', dev: 'assisted' }, stages), '?q=ai&scope=design&dev=assisted');
  assert.equal(serializeCatalogQuery({ q: ' verilog-a ', scope: '', dev: 'assisted' }, stages), '?q=verilog-a&dev=assisted');
  assert.equal(serializeCatalogQuery({ q: 'gm/id & more', scope: 'bogus', dev: '' }, stages), '?q=gm%2Fid+%26+more');
  const query = { q: 'ＡＩ 設計', scope: 'simulation', dev: 'assisted' } as const;
  assert.deepEqual(parseCatalogQuery(serializeCatalogQuery(query, stages), stages), query);
});

test('unknown parameters, including Timeline/Events keys, never survive normalization', () => {
  const search = '?companies=apple&kind=organizational&foo=bar&q=pll&scope=nope&dev=assisted';
  const query = parseCatalogQuery(search, stages);
  assert.deepEqual(query, { q: 'pll', scope: '', dev: 'assisted' });
  assert.equal(serializeCatalogQuery(query, stages), '?q=pll&dev=assisted');
  assert.equal(serializeCatalogQuery(parseCatalogQuery('?companies=apple&kind=x&foo=1', stages), stages), '');
});

test('catalogUrl keeps the path and the hash and replaces only the query', () => {
  const location = { pathname: '/ams-signals/analog/', hash: '#ngspice--name' };
  assert.equal(catalogUrl(location, { q: 'ai', scope: 'design', dev: 'assisted' }, stages), '/ams-signals/analog/?q=ai&scope=design&dev=assisted#ngspice--name');
  assert.equal(catalogUrl(location, emptyCatalogQuery, stages), '/ams-signals/analog/#ngspice--name');
  assert.equal(catalogUrl({ pathname: '/lab/', hash: '' }, emptyCatalogQuery, stages), '/lab/');
});
