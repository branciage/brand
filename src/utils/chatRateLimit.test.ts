import test from 'node:test';
import assert from 'node:assert/strict';
import { VisitorRateLimiter } from './chatRateLimit';

test('VisitorRateLimiter allows up to maxRequests within window and blocks excess', () => {
  const limiter = new VisitorRateLimiter(3, 60_000);
  const t0 = 1_000_000;

  assert.equal(limiter.check('visitor-1', t0).allowed, true);
  assert.equal(limiter.check('visitor-1', t0 + 100).allowed, true);
  assert.equal(limiter.check('visitor-1', t0 + 200).allowed, true);

  const blocked = limiter.check('visitor-1', t0 + 300);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSec >= 59);

  // Separate visitor is unaffected
  assert.equal(limiter.check('visitor-2', t0 + 300).allowed, true);

  // Window resets after windowMs
  const reset = limiter.check('visitor-1', t0 + 60_001);
  assert.equal(reset.allowed, true);
  assert.equal(reset.remaining, 2);
});
