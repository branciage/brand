import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateSpecificationSummary,
  formatDesignSummary,
  mapMaterialToLeadFenceType,
  type FenceDesignConfig,
} from './pricing';

const baseSlatted: FenceDesignConfig = {
  material: 'slatted_timber',
  style: 'horizontal_slat',
  heightM: 1.8,
  colorHex: '#A4663E',
  colorName: 'Western Red Cedar',
  lengthM: 27,
  gate: 'none',
};

test('calculateSpecificationSummary computes domestic metric bays and posts cleanly', () => {
  const spec = calculateSpecificationSummary(baseSlatted);
  assert.equal(spec.sector, 'Domestic');
  assert.equal(spec.bayCount, 15);
  assert.equal(spec.postCount, 16);
  assert.match(spec.quotationStatus, /site survey/i);
});

test('adding a driveway gate adds extra structural gate posts and hardware specification', () => {
  const noGate = calculateSpecificationSummary(baseSlatted);
  const withGate = calculateSpecificationSummary({ ...baseSlatted, gate: 'driveway' });
  assert.equal(withGate.postCount, noGate.postCount + 2);
  assert.ok(withGate.hardwareSpec.includes('Steel-framed'));
});

test('commercial 358 mesh sets wider 2.75 m post centres and Commercial sector', () => {
  const spec = calculateSpecificationSummary({
    ...baseSlatted,
    material: 'security_mesh',
    style: 'mesh_358',
    heightM: 2.4,
    lengthM: 55,
  });
  assert.equal(spec.sector, 'Commercial & High-Security');
  assert.equal(spec.bayWidthM, 2.75);
  assert.equal(spec.bayCount, 20);
});

test('formatDesignSummary uses metric measurements and site-survey quotation note without pricing', () => {
  const spec = calculateSpecificationSummary({ ...baseSlatted, gate: 'pedestrian' });
  const summary = formatDesignSummary({ ...baseSlatted, gate: 'pedestrian' }, spec);
  assert.ok(summary.includes('1.8 m'));
  assert.ok(summary.includes('27 linear metres'));
  assert.ok(summary.includes('site survey'));
  assert.equal(summary.includes('$'), false);
  assert.equal(summary.includes('£'), false);
});

test('mapMaterialToLeadFenceType maps material and gate selections accurately', () => {
  assert.equal(mapMaterialToLeadFenceType('slatted_timber', 'driveway'), 'Automated Driveway Gate');
  assert.equal(mapMaterialToLeadFenceType('security_mesh', 'none'), '358 Security Mesh');
  assert.equal(mapMaterialToLeadFenceType('palisade', 'pedestrian'), 'Steel Palisade Fencing');
});
