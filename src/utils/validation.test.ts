import test from 'node:test';
import assert from 'node:assert/strict';
import { validateLeadInput } from './validation';

test('validateLeadInput accepts a valid UK Fenceways demo enquiry payload', () => {
  const result = validateLeadInput({
    name: 'Oliver Bennett',
    phone: '0161 241 8739',
    email: 'oliver.demo@example.co.uk',
    postcode: 'm24wq',
    sector: 'Domestic',
    fenceType: 'Slatted Timber Fencing',
    message: 'Looking for roughly 24 metres of 1.8 m horizontal slatted timber.',
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
  assert.equal(result.sanitized.postcode, 'M2 4WQ');
});

test('validateLeadInput rejects invalid email, bad UK postcode, and missing name', () => {
  const result = validateLeadInput({
    name: 'A',
    phone: '123',
    email: 'bad-email',
    postcode: '90210',
    sector: 'Commercial & High-Security',
    fenceType: 'Invalid System',
    message: '',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.email);
  assert.ok(result.errors.postcode);
  assert.ok(result.errors.fenceType);
});

test('validateLeadInput trims and clamps oversized message and designSummary', () => {
  const longMessage = 'x'.repeat(2000);
  const longSummary = 'y'.repeat(800);
  const result = validateLeadInput({
    name: '  Hannah Clarke  ',
    phone: '0208 243 8577',
    email: 'hannah.demo@example.co.uk',
    postcode: 'EC2A4NE',
    sector: 'Commercial & High-Security',
    fenceType: '358 Security Mesh',
    message: longMessage,
    designSummary: longSummary,
  });

  assert.equal(result.valid, true);
  assert.equal(result.sanitized.name, 'Hannah Clarke');
  assert.equal(result.sanitized.postcode, 'EC2A 4NE');
  assert.equal(result.sanitized.message.length, 1500);
  assert.equal(result.sanitized.designSummary?.length, 500);
});
