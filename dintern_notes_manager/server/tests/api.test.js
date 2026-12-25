// Runs against a separate database that is dropped afterwards
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import app from '../app.js';

await mongoose.connect(process.env.TEST_MONGODB_URI || 'mongodb://127.0.0.1:27017/journal_studio_test', { serverSelectionTimeoutMS: 5000 });
await mongoose.connection.dropDatabase();
const server = app.listen(0);
const base = `http://localhost:${server.address().port}/api/notes`;
const call = async (method, path = '', body) => {
  const r = await fetch(base + path, { method, headers: { 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) });
  return { status: r.status, data: await r.json() };
};

try {
  assert.equal((await call('POST', '', { title: ' ', content: 'x' })).status, 400);
  const a = await call('POST', '', { title: 'Alpha (1)', content: 'first page' });
  assert.equal(a.status, 201);
  const b = await call('POST', '', { title: 'Beta', content: 'second page' });
  const id = `/${a.data._id}`;
  assert.equal((await call('GET', id)).data.title, 'Alpha (1)');
  assert.equal((await call('GET', '?search=(1)')).data.length, 1);
  assert.equal((await call('GET', '?search=SECOND')).data[0].title, 'Beta');
  assert.equal((await call('GET', '?sort=newest')).data[0]._id, b.data._id);
  assert.equal((await call('GET', '?sort=oldest')).data[0]._id, a.data._id);
  const pinned = await call('PUT', id, { isPinned: true });
  assert.equal(pinned.data.updatedAt, a.data.updatedAt);
  assert.equal((await call('GET', '?pinned=true')).data.length, 1);
  assert.equal((await call('PUT', id, { isPinned: false })).data.isPinned, false);
  await call('PUT', id, { content: 'edited' });
  assert.equal((await call('GET', '?sort=updated')).data[0]._id, a.data._id);
  await call('PUT', id, { isArchived: true });
  assert.equal((await call('GET', '?archived=true')).data.length, 1);
  assert.equal((await call('PUT', id, { isArchived: false })).data.isArchived, false);
  await call('PUT', id, { isTrashed: true });
  assert.equal((await call('GET', '?trashed=true')).data.length, 1);
  assert.equal((await call('GET')).data.length, 1);
  assert.equal((await call('PUT', id, { isPinned: 'yes' })).status, 400);
  assert.equal((await call('GET', '/bad-id')).status, 400);
  assert.equal((await call('DELETE', id)).status, 200);
  assert.equal((await call('GET', id)).status, 404);
  console.log('All API tests passed');
} finally {
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
  server.close();
}
