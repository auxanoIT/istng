import test from 'node:test';
import assert from 'node:assert/strict';
import { typescriptLoader } from './helpers/load-typescript.mjs';

test('verification provider failures never submit enquiries', async () => {
  for (const path of ['app/api/lead/route.ts', 'app/api/estimate/route.ts']) {
    for (const failure of [false, new Error('network failure')]) {
      let providerCalls = 0;
      const schema = { safeParse: () => ({ success: true, data: { context: 'contact', serviceInterest: '', message: '', turnstileToken: 'test' } }) };
      const load = typescriptLoader({ overrides: {
        'next/server': { NextResponse: { json: (data, init) => Response.json(data, init) } },
        '@/lib/content': { getEstimatorConfig: async () => { throw new Error('unexpected estimator call'); } },
        '@/lib/schemas': { leadSchema: schema, estimateSchema: schema },
        '@/lib/integrations': {
          verifyTurnstile: async () => { if (failure instanceof Error) throw failure; return failure; },
          submitToHubSpot: async () => { providerCalls++; return true; },
        },
      } });
      const response = await load(path).POST(new Request('https://example.com/api/test', { method: 'POST', body: '{}' }));
      assert.equal(response.status, failure instanceof Error ? 503 : 400, path);
      assert.match((await response.json()).error, /verification/i);
      assert.equal(providerCalls, 0);
    }
  }
});

test('verification rejects service errors and supplies a timeout', async () => {
  let signal;
  const load = typescriptLoader({ env: { TURNSTILE_SECRET_KEY: 'test' }, fetch: async (_url, options) => {
    signal = options.signal;
    return new Response('unavailable', { status: 503 });
  } });
  await assert.rejects(load('lib/integrations.ts').verifyTurnstile('test'));
  assert.ok(signal instanceof AbortSignal);
});
