const { test, afterEach } = require('node:test');
const assert = require('node:assert/strict');
const handler = require('../api/instagram');

const originalFetch = global.fetch;
const originalToken = process.env.INSTAGRAM_ACCESS_TOKEN;
afterEach(() => {
  global.fetch = originalFetch;
  if (originalToken === undefined) delete process.env.INSTAGRAM_ACCESS_TOKEN;
  else process.env.INSTAGRAM_ACCESS_TOKEN = originalToken;
});

function response() {
  return {
    headers: {},
    setHeader(name, value) { this.headers[name] = value; },
    status(code) { this.code = code; return this; },
    json(body) { this.body = body; return this; },
  };
}

test('requires a configured token and GET', async () => {
  delete process.env.INSTAGRAM_ACCESS_TOKEN;
  const missing = response();
  await handler({ method: 'GET' }, missing);
  assert.equal(missing.code, 503);
  const method = response();
  await handler({ method: 'POST' }, method);
  assert.equal(method.code, 405);
});

test('returns usable images and video thumbnails without exposing the token', async () => {
  process.env.INSTAGRAM_ACCESS_TOKEN = 'secret';
  global.fetch = async (url, options) => {
    assert.equal(url.searchParams.has('access_token'), false);
    assert.equal(options.headers.Authorization, 'Bearer secret');
    return { ok: true, json: async () => ({ data: [
      { id: '1', media_type: 'IMAGE', media_url: 'https://cdn.example/image', permalink: 'https://www.instagram.com/p/1/', caption: 'Look' },
      { id: '2', media_type: 'VIDEO', thumbnail_url: 'https://cdn.example/video', permalink: 'https://www.instagram.com/p/2/' },
      { id: '3', media_type: 'IMAGE', media_url: 'https://cdn.example/image', permalink: 'https://evil.example/' },
      { id: '4', media_type: 'VIDEO', permalink: 'https://www.instagram.com/p/4/' },
    ] }) };
  };
  const res = response();
  await handler({ method: 'GET' }, res);
  assert.equal(res.code, 200);
  assert.deepEqual(res.body.map((post) => post.id), ['1', '2']);
  assert.equal(JSON.stringify(res.body).includes('secret'), false);
});

test('handles failed Instagram requests without leaking details', async () => {
  process.env.INSTAGRAM_ACCESS_TOKEN = 'secret';
  global.fetch = async () => { throw new Error('secret'); };
  const res = response();
  await handler({ method: 'GET' }, res);
  assert.equal(res.code, 502);
  assert.deepEqual(res.body, { error: 'Instagram unavailable' });
});