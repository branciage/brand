import {
  COMPANY_CONFIG,
  type FenceStyleKey,
  type GateKey,
  type MaterialKey,
} from '../config/company.ts';

export type HeightMetres = 1.2 | 1.5 | 1.8 | 2.4;

export interface FenceDesignConfig {
  material: MaterialKey;
  style: FenceStyleKey;
  heightM: HeightMetres;
  colorHex: string;
  colorName: string;
  lengthM: number;
  gate: GateKey;
}

export interface SpecificationEstimate {
  sector: 'Domestic' | 'Commercial & High-Security';
  bayCount: number;
  postCount: number;
  bayWidthM: number;
  hardwareSpec: string;
  timberOrFinishNote: string;
  quotationStatus: string;
}

export function calculateSpecificationSummary(
  config: FenceDesignConfig
): SpecificationEstimate {
  const spec = COMPANY_CONFIG.configuratorSpecs.materials[config.material];
  const isCommercial = spec.sector === 'Commercial & High-Security';
  const bayWidthM = isCommercial ? 2.75 : 1.8;
  const clampedLength = Math.max(5, Math.min(150, config.lengthM));
  const bayCount = Math.max(1, Math.ceil(clampedLength / bayWidthM));
  const postCount = bayCount + 1 + (config.gate === 'driveway' ? 2 : config.gate === 'pedestrian' ? 1 : 0);

  let hardwareSpec = 'Corrosion-resistant exterior fixings';
  if (config.gate === 'driveway') {
    hardwareSpec = isCommercial
      ? 'Heavy-duty bi-parting steel leaf chassis with access-control prep'
      : 'Steel-framed clad leaf with stainless steel hinges & drop bolts';
  } else if (config.gate === 'pedestrian') {
    hardwareSpec = 'Stainless steel hinges, ring latch & lockable throw bolt';
  } else if (isCommercial) {
    hardwareSpec = 'Anti-tamper shear-nut clamp bars & concrete-set steel posts';
  }

  const timberOrFinishNote =
    config.material === 'slatted_timber' || config.material === 'closeboard'
      ? 'FSC-certified timber option · 10-year installation guarantee'
      : 'BS EN architectural finish · 10-year installation guarantee';

  return {
    sector: spec.sector,
    bayCount,
    postCount,
    bayWidthM,
    hardwareSpec,
    timberOrFinishNote,
    quotationStatus: 'Free written quotation following on-site survey',
  };
}

export function formatDesignSummary(
  config: FenceDesignConfig,
  spec: SpecificationEstimate
): string {
  const matLabel = COMPANY_CONFIG.configuratorSpecs.materials[config.material].label;
  const gateLabel = COMPANY_CONFIG.configuratorSpecs.gates[config.gate].label;
  const styleObj = COMPANY_CONFIG.configuratorSpecs.materials[config.material].styles.find(
    (s) => s.key === config.style
  );
  const styleLabel = styleObj ? styleObj.label : config.style;

  return `${config.heightM.toFixed(1)} m ${matLabel} (${styleLabel}, ${config.colorName}), ${config.lengthM} linear metres (~${spec.bayCount} bays, ${spec.postCount} posts), ${gateLabel} — ${spec.quotationStatus}.`;
}

export function mapMaterialToLeadFenceType(material: MaterialKey, gate: GateKey): string {
  if (gate === 'driveway') return 'Automated Driveway Gate';
  if (material === 'slatted_timber') return 'Slatted Timber Fencing';
  if (material === 'closeboard') return 'Closeboard & Panels';
  if (material === 'security_mesh') return '358 Security Mesh';
  if (material === 'palisade') return 'Steel Palisade Fencing';
  return 'Automated Driveway Gate';
}
