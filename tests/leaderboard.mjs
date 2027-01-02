// Tests the hearts leaderboard of the helper (server/) with a pretend KV.   node tests/leaderboard.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../server/bookshelf-drive-worker.js', import.meta.url));
const helper = (await import('data:text/javascript;base64,' + src.toString('base64'))).default;

const store = new Map();
const LB = {
  get: async (k) => store.get(k)?.v ?? null,
  put: async (k, v, o) => void store.set(k, { v, metadata: o?.metadata }),
  delete: async (k) => void store.delete(k),
  list: async ({ prefix }) => ({
    keys: [...store].reduce((l, [name, x]) => (name.startsWith(prefix) ? l.concat({ name, metadata: x.metadata }) : l), []),
    list_complete: true,
  }),
};
const app = 'https://spendrax.github.io';
const save = async (id, name, hearts, join = true) =>
  (await helper.fetch(new Request('https://h/lb', { method: 'POST', headers: { Origin: app }, body: JSON.stringify({ id: id.repeat(24), name, hearts, join }) }), { LB })).json();

// the list kept before is carried over
store.set('board', { v: JSON.stringify([{ id: 'a'.repeat(24), n: 'Ana', h: 300, t: Date.now() - 864e5, w: 1, wb: 0 }]) });
assert.equal((await save('b', 'Bob', 100)).count, 2);
assert.ok(!store.has('board'));
// two people saving at the same moment are both kept
await Promise.all([save('a', 'Ana', 400), save('c', 'Cleo', 500)]);
const now = await save('b', 'Bob', 120);
assert.deepEqual(now.top.map((x) => [x.n, x.h]), [['Cleo', 500], ['Ana', 400], ['Bob', 120]]);
assert.equal((await save('d', 'bob', 5)).error, 'name_taken');
assert.equal((await save('c', 'Cleo', 0, false)).count, 2);
console.log('leaderboard ok');
