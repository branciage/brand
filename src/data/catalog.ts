import type { MiniRenderPreset } from '../three/FenceMini3D';

export interface ServiceItem {
  id: string;
  sector: 'Domestic' | 'Commercial & Security';
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  specBadge: string;
  miniPreset: MiniRenderPreset;
}

export interface ShowcaseProject {
  id: string;
  title: string;
  category: 'Domestic' | 'Commercial & Security';
  location: string;
  system: string;
  image: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export const DOMESTIC_SERVICES: ServiceItem[] = [
  {
    id: 'slatted-timber',
    sector: 'Domestic',
    title: 'Contemporary Slatted Timber Fencing',
    subtitle: 'Single-sided & double-sided architectural runs',
    description:
      'Custom-built slatted garden fencing machined for clean horizontal shadow lines, available in FSC-certified timber where specified and finished with stainless steel fixings.',
    highlights: [
      'Consistent spacing with concealed rails on double-sided builds',
      'FSC-certified timber options including Western red cedar and larch',
      'Fitted neatly along brick walls, rendered plinths, or stepped gardens',
    ],
    image: '/fenceways/slatted-hero.jpg',
    imageAlt: 'Horizontal architectural slatted timber garden wall installation',
    specBadge: 'Timber · Domestic',
    miniPreset: {
      material: 'slatted_timber',
      style: 'horizontal_slat',
      heightM: 1.8,
      colorHex: '#A4663E',
      gate: 'none',
    },
  },
  {
    id: 'closeboard-panels',
    sector: 'Domestic',
    title: 'Closeboard, Featheredge & Concrete Post Runs',
    subtitle: 'Heavy-duty garden privacy built on site',
    description:
      'Full featheredge closeboard boundaries with concrete gravel boards and recessed posts for shelter, ground-moisture protection, and clean privacy.',
    highlights: [
      'Pressure-treated vertical featheredge boards suited to British weather',
      'Concrete gravel boards keep timber rails clear of damp soil',
      'Covered by our 10-year installation guarantee',
    ],
    image: '/fenceways/security-mesh.jpg',
    imageAlt: 'Closeboard featheredge timber fence installed between concrete posts and gravel boards',
    specBadge: 'Closeboard · Concrete Posts',
    miniPreset: {
      material: 'closeboard',
      style: 'closeboard_panel',
      heightM: 1.8,
      colorHex: '#7D5130',
      gate: 'none',
    },
  },
  {
    id: 'bespoke-garden-gates',
    sector: 'Domestic',
    title: 'Bespoke Timber & Clad Driveway Gates',
    subtitle: 'Made-to-measure side & entrance gates',
    description:
      'Every residential gate is built to suit the exact opening rather than trimmed from off-the-shelf frames, hung with heavy-duty black and stainless exterior ironmongery.',
    highlights: [
      'Heavy-duty shoot bolts, hinges, and diagonal structural bracing',
      'Manual pedestrian gates or automated bi-parting driveway gates',
      'Fitted exclusively by our own in-house installers',
    ],
    image: '/fenceways/gate-ironmongery.jpg',
    imageAlt: 'Custom-built exterior timber gate fitted with heavy-duty shoot bolt and stainless pin',
    specBadge: 'Gates · Stainless Ironmongery',
    miniPreset: {
      material: 'automated_gate',
      style: 'bi_parting_gate',
      heightM: 1.8,
      colorHex: '#965A38',
      gate: 'driveway',
    },
  },
];

export const COMMERCIAL_SERVICES: ServiceItem[] = [
  {
    id: 'commercial-gates-access',
    sector: 'Commercial & Security',
    title: 'Automated Vehicle Gates, Rising Bollards & Access Control',
    subtitle: 'Controlled entry for developments, campuses & estates',
    description:
      'Automated swing and sliding entrance gates paired with stainless rising security bollards and access-control intercom pedestals tailored to site traffic.',
    highlights: [
      'Intercom access pedestals, rising security bollards & bi-parting gates',
      'CHAS-accredited installation delivered UK-wide',
      'Full RAMS documentation issued prior to site mobilisation',
    ],
    image: '/fenceways/commercial-datacentre.jpg',
    imageAlt: 'Automated security entrance gate with stainless rising bollards and intercom pedestal',
    specBadge: 'Access & Bollards · High-Security',
    miniPreset: {
      material: 'automated_gate',
      style: 'bi_parting_gate',
      heightM: 2.4,
      colorHex: '#26333B',
      gate: 'driveway',
    },
  },
  {
    id: 'steel-palisade',
    sector: 'Commercial & Security',
    title: 'Steel Palisade Perimeter Fencing',
    subtitle: 'Industrial estates, yards & transport corridors',
    description:
      'High-rigidity steel palisade systems fabricated with D-section or W-section pales and tamper-resistant shear nuts for tough industrial boundary protection.',
    highlights: [
      'Galvanised or corporate RAL powder-coated steel pale profiles',
      'Prepared in bulk for commercial perimeter programmes nationwide',
      'Backed by £10m public liability & £5m professional indemnity cover',
    ],
    image: '/fenceways/steel-palisade.jpg',
    imageAlt: 'Galvanised steel palisade sections stacked for commercial security installation',
    specBadge: 'Palisade · Industrial Supply',
    miniPreset: {
      material: 'palisade',
      style: 'palisade_d',
      heightM: 2.4,
      colorHex: '#2C3236',
      gate: 'none',
    },
  },
  {
    id: 'mesh-358-systems',
    sector: 'Commercial & Security',
    title: '358 Security Mesh, Perimeter Gates & Schools',
    subtitle: 'Critical infrastructure, utilities & high-security lines',
    description:
      'High-security perimeter gates, rising security bollards, 358 anti-climb weldmesh, and school boundary packages executed nationwide by our own accredited crews.',
    highlights: [
      'Anti-climb 358 weldmesh and high-security steel entrance leaves',
      '10-year workmanship and fixings guarantee',
      'Every enquiry answered within one working day',
    ],
    image: '/fenceways/estate-perimeter.jpg',
    imageAlt: 'High-security metal estate entrance gates with stainless steel rising bollards',
    specBadge: 'High-Security · UK-Wide',
    miniPreset: {
      material: 'security_mesh',
      style: 'mesh_358',
      heightM: 2.4,
      colorHex: '#26333B',
      gate: 'none',
    },
  },
];

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: 'london-slatted-residence',
    title: 'London Architectural Slatted Perimeter',
    category: 'Domestic',
    location: 'London',
    system: 'Horizontal Slatted Timber',
    image: '/fenceways/slatted-hero.jpg',
    imageAlt: 'Architectural horizontal slatted timber residential fence in London',
    summary:
      'Architectural horizontal slatted timber boundary built flush to brick piers and rendered garden retaining walls by our in-house team.',
    highlights: [
      'Precision-spaced horizontal timber battens',
      'FSC-certified timber specification available',
      '10-year installation guarantee',
    ],
  },
  {
    id: 'gate-stainless-ironmongery',
    title: 'Custom-Built Timber Gate & Ironmongery',
    category: 'Domestic',
    location: 'London & Cheshire',
    system: 'Made-to-Measure Timber Gate',
    image: '/fenceways/gate-ironmongery.jpg',
    imageAlt: 'Custom exterior timber gate fitted with black latch bolt and stainless pin',
    summary:
      'Custom-built exterior timber gate framed with diagonal structural bracing and heavy-duty stainless hardware for smooth daily alignment.',
    highlights: [
      'Fabricated to suit the exact masonry opening',
      'Stainless exterior bolt & pin fixings',
      'In-house fitting without subcontracting',
    ],
  },
  {
    id: 'automated-gate-bollards',
    title: 'Automated Gate, Bollards & Entry Pedestal',
    category: 'Commercial & Security',
    location: 'London',
    system: 'Automated Entrance Gate & Bollards',
    image: '/fenceways/commercial-datacentre.jpg',
    imageAlt: 'Automated bi-parting metal gate with stainless bollards and entry control pillar',
    summary:
      'Bi-parting steel security gate paired with three stainless steel rising bollards and an access-control intercom pillar.',
    highlights: [
      'Integrated keypad & entry pedestal control',
      '£10m public liability & £5m professional indemnity',
      'Full RAMS issued before site work',
    ],
  },
  {
    id: 'estate-security-bollards',
    title: 'High-Security Entrance Gates & Rising Bollards',
    category: 'Commercial & Security',
    location: 'Nationwide UK',
    system: 'Perimeter Security Gates & Bollards',
    image: '/fenceways/estate-perimeter.jpg',
    imageAlt: 'High-security metal gates and stainless steel bollards at gated entrance',
    summary:
      'Engineered entrance gate pair and rising stainless steel bollards delivered under CHAS accreditation by in-house installation teams.',
    highlights: [
      'Dual masonry gate piers with keypad entry',
      'Stainless steel anti-ram bollards',
      '10-year workmanship and fixings guarantee',
    ],
  },
  {
    id: 'london-slatted-front-gate',
    title: 'Slatted Courtyard Gate & Twin Piers',
    category: 'Domestic',
    location: 'London',
    system: 'Horizontal Slatted Pedestrian Gate',
    image: '/fenceways/cheshire-contemporary.jpg',
    imageAlt: 'Horizontal slatted timber front gate and matching boundary slats in London',
    summary:
      'Matched horizontal slatted timber gate and boundary infill framed cleanly between rendered piers with recessed hardware.',
    highlights: [
      'Continuous horizontal sightline across bay and gate',
      'Built to measure rather than cut down',
      '10-year installation guarantee',
    ],
  },
  {
    id: 'cheshire-driveway-slatted',
    title: 'Cheshire Long-Run Slatted Timber Boundary',
    category: 'Domestic',
    location: 'Cheshire',
    system: 'Horizontal Slatted Timber Fencing',
    image: '/fenceways/cheshire-fencing.jpg',
    imageAlt: 'Long continuous slatted timber fence line along Cheshire driveway',
    summary:
      'Extended continuous horizontal slatted timber boundary installed along a private driveway from our Manchester hub.',
    highlights: [
      'Uniform slat alignment over extended metreage',
      'Direct service from our Manchester office',
      'FSC-certified timber options available',
    ],
  },
  {
    id: 'closeboard-concrete-boundary',
    title: 'Closeboard Featheredge & Concrete Gravel Boards',
    category: 'Domestic',
    location: 'Manchester & North West',
    system: 'Closeboard Privacy Fencing',
    image: '/fenceways/security-mesh.jpg',
    imageAlt: 'Closeboard timber fence run with concrete posts and gravel boards',
    summary:
      'Vertical featheredge closeboard run mounted between concrete posts and gravel boards for long-term ground-level durability.',
    highlights: [
      'Pressure-treated featheredge boards',
      'Concrete gravel boards lift timber off wet soil',
      '10-year installation guarantee',
    ],
  },
  {
    id: 'in-house-fitting-crew',
    title: 'In-House Fenceways Installation Craftsmanship',
    category: 'Domestic',
    location: 'London & Manchester',
    system: 'In-House Carpentry & Site Fitting',
    image: '/fenceways/slatted-gate.jpg',
    imageAlt: 'Fenceways in-house installers fitting horizontal timber fencing on site',
    summary:
      'Every domestic garden and commercial boundary is fitted directly by employed Fenceways teams—never passed out to subcontractors.',
    highlights: [
      'Dedicated London & Manchester fitting crews',
      'Clean site practice with precision power carpentry',
      '10-year workmanship and fixings guarantee',
    ],
  },
  {
    id: 'palisade-stock-fabrication',
    title: 'Galvanised Steel Palisade Preparation',
    category: 'Commercial & Security',
    location: 'Nationwide UK',
    system: 'Steel Palisade Perimeter Systems',
    image: '/fenceways/steel-palisade.jpg',
    imageAlt: 'Galvanised steel palisade sections stacked ready for commercial deployment',
    summary:
      'Heavy-gauge galvanised steel palisade components staged cleanly for commercial perimeter deployment across the UK.',
    highlights: [
      'D-section & W-section steel pales',
      'CHAS-accredited commercial contractors',
      'Detailed written quotation after survey',
    ],
  },
];

export const VERIFIED_FAQS: FaqEntry[] = [
  {
    question: 'Do you cover both residential gardens and commercial security projects?',
    answer:
      'Yes. We run dedicated residential teams for slatted timber, closeboard, and bespoke gates alongside accredited commercial teams installing 358 security mesh, steel palisade, automated gates, bollards, and school perimeters nationwide.',
  },
  {
    question: 'What does your 10-year installation guarantee cover?',
    answer:
      'Every domestic and commercial project carries our 10-year workmanship and fixings guarantee. All work is designed, fabricated, and installed by our own in-house teams rather than subcontracted.',
  },
  {
    question: 'How do quotations work for residential and commercial sites?',
    answer:
      'Because ground levels, soil, access, and specification vary by plot, we arrange a site visit before issuing a formal written quotation. You can also explore layouts and dimensions in our 3D estimator first.',
  },
  {
    question: 'Where are your offices and which regions do you serve?',
    answer:
      'We operate from offices in Manchester (82 King Street, M2 4WQ — 0161 241 8739) and London (86–90 Paul Street, EC2A 4NE — 0208 243 8577), covering Greater London, Greater Manchester, Cheshire, and commercial schemes nationwide.',
  },
  {
    question: 'Do you use FSC-certified timber and stainless steel hardware?',
    answer:
      'Yes. We offer FSC-certified timber options where specified alongside pressure-treated structural components and stainless steel exterior ironmongery on our bespoke gates.',
  },
];
