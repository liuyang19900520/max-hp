import { deepEqual, equal, match } from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFile, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

const book = { bookId: 12, title: 'Public', secret: 0, finishReading: 1, notes: 'omit' };
const previous = '{"syncedAt":"2026-01-01","books":[{"title":"Last good snapshot"}]}';

// Run the real CLI and file replacement in isolation with no inherited credentials.
async function run(t, payload, status = 200) {
  const cwd = await mkdtemp(join(tmpdir(), 'shelf-'));
  t.after(() => rm(cwd, { recursive: true, force: true }));
  await mkdir(join(cwd, 'scripts'));
  await mkdir(join(cwd, 'src/data'), { recursive: true });
  await copyFile(new URL('./sync-weread.mjs', import.meta.url), join(cwd, 'scripts/sync.mjs'));
  const target = join(cwd, 'src/data/reading.json');
  await writeFile(target, previous);
  const script = `
    globalThis.fetch = async (_, { body }) => {
      if (JSON.parse(body).skill_version !== '1.0.7') throw new Error('Wrong version');
      return Response.json(${JSON.stringify(payload)}, { status: ${status} });
    };
    await import('./scripts/sync.mjs');
  `;
  const child = spawnSync(process.execPath, ['--input-type=module', '-e', script], {
    cwd,
    encoding: 'utf8',
    env: { WEREAD_API_KEY: 'mock' },
  });
  return { ...child, saved: await readFile(target, 'utf8') };
}

test('upgrade notice keeps valid business data and only public finished display fields', async (t) => {
  const result = await run(t, {
    upgrade_info: { message: 'omit' },
    errcode: 0,
    data: {
      books: [
        book,
        { ...book, secret: 1 },
        { ...book, secret: undefined },
        { ...book, finishReading: 0 },
      ],
    },
  });
  equal(result.status, 0);
  match(result.stderr, /update available/);
  deepEqual(JSON.parse(result.saved).books, [
    { id: '12', title: 'Public', author: '', cover: null, url: null },
  ]);
});

for (const [name, payload, status] of [
  ['business failure with upgrade', { upgrade_info: {}, errcode: 42, books: [book] }],
  ['nested error', { data: { errcode: -1, books: [book] } }],
  ['HTTP failure', { books: [book] }, 503],
  ['bad shape', { data: {} }],
  ['invalid book', { books: [{ ...book, title: '' }] }],
  ['private-only response', { books: [{ ...book, secret: 1 }] }],
  ['unknown privacy', { books: [{ ...book, secret: undefined }] }],
  ['duplicate IDs', { books: [book, book] }],
  ['empty shelf', { books: [] }],
]) {
  test(name + ' preserves previous snapshot byte for byte', async (t) => {
    const result = await run(t, payload, status);
    equal(result.status, 1);
    equal(result.saved, previous);
  });
}

test('unwrapped response succeeds with an advisory and string zero error code', async (t) => {
  const result = await run(t, { upgrade_info: {}, errcode: '0', books: [book] });
  equal(result.status, 0);
  equal(JSON.parse(result.saved).books.length, 1);
});
