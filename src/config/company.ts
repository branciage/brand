export type MaterialKey = 'slatted_timber' | 'closeboard' | 'security_mesh' | 'palisade' | 'automated_gate';
export type FenceStyleKey =
  | 'horizontal_slat'
  | 'double_sided_slat'
  | 'closeboard_panel'
  | 'mesh_358'
  | 'palisade_d'
  | 'bi_parting_gate';

export type GateKey = 'none' | 'pedestrian' | 'driveway';

export interface OfficeLocation {
  city: string;
  phoneDisplay: string;
  phoneHref: string;
  address: string;
  postcode: string;
}

export interface MaterialConfigSpec {
  label: string;
  sector: 'Domestic' | 'Commercial & High-Security';
  defaultColor: string;
  description: string;
  colors: { name: string; hex: string }[];
  styles: { key: FenceStyleKey; label: string }[];
}

export const COMPANY_CONFIG = {
  name: 'Fenceways',
  legalName: 'Fenceways Group Ltd',
  companyNumber: '16753453',
  disclaimer: 'Unofficial concept design, not the Fenceways website.',
  demoNotice:
    'Interactive concept demo — please do not submit real personal data. Enquiries are simulated locally and are not transmitted to Fenceways.',
  tagline: 'Bespoke domestic fencing, automated gates & commercial high-security systems.',
  email: 'admin@fenceways.co.uk',
  hours: 'Mon–Fri, 9:00 am – 5:00 pm',
  coverageSummary: 'London, Manchester & Nationwide UK',
  responseCommitment: 'Every enquiry answered within one working day',
  guaranteeHeadline: '10-year installation guarantee',
  guaranteeDetail:
    'Every installation is covered by a 10-year workmanship and fixings guarantee, with FSC-certified timber where specified and stainless steel hardware on external gates.',
  offices: [
    {
      city: 'Manchester',
      phoneDisplay: '0161 241 8739',
      phoneHref: 'tel:01612418739',
      address: '82 King Street, Manchester',
      postcode: 'M2 4WQ',
    },
    {
      city: 'London',
      phoneDisplay: '0208 243 8577',
      phoneHref: 'tel:02082438577',
      address: '86–90 Paul Street, London',
      postcode: 'EC2A 4NE',
    },
  ] as OfficeLocation[],
  serviceRegions: [
    'Greater London & Home Counties',
    'Greater Manchester & Cheshire',
    'North West & Lancashire',
    'Nationwide Commercial Projects',
  ],
  commercialCredentials: [
    'CHAS-accredited contractor',
    '£10m public liability insurance',
    '£5m professional indemnity cover',
    'Full RAMS issued prior to site mobilisation',
    'In-house fabrication & fitting teams — no subcontracting',
  ],
  verifiedFacts: [
    'In-house design, fabrication & installation',
    '10-year installation guarantee',
    'FSC-certified timber where specified',
    'London, Manchester & Nationwide coverage',
  ],
  configuratorSpecs: {
    materials: {
      slatted_timber: {
        label: 'Slatted Timber',
        sector: 'Domestic',
        defaultColor: '#A4663E',
        description: 'Planed horizontal slats with clean shadow gaps and stainless fixings.',
        colors: [
          { name: 'Western Red Cedar', hex: '#A4663E' },
          { name: 'Siberian Larch', hex: '#B98856' },
          { name: 'Charcoal Stain', hex: '#383A3D' },
        ],
        styles: [
          { key: 'horizontal_slat', label: 'Single-Sided Slatted' },
          { key: 'double_sided_slat', label: 'Double-Sided Architectural' },
        ],
      },
      closeboard: {
        label: 'Closeboard Privacy',
        sector: 'Domestic',
        defaultColor: '#8B5A36',
        description: 'Pressure-treated featheredge boards built cleanly on site.',
        colors: [
          { name: 'Pressure-Treated Brown', hex: '#7D5130' },
          { name: 'Natural Timber', hex: '#A67A4B' },
          { name: 'Slate Paint', hex: '#4B4A46' },
        ],
        styles: [{ key: 'closeboard_panel', label: 'Traditional Closeboard' }],
      },
      security_mesh: {
        label: '358 Security Mesh',
        sector: 'Commercial & High-Security',
        defaultColor: '#26333B',
        description: 'Anti-climb tight-aperture welded steel mesh for sensitive sites.',
        colors: [
          { name: 'Slate Charcoal RAL 7016', hex: '#26333B' },
          { name: 'Moss Green RAL 6005', hex: '#213B2B' },
          { name: 'Galvanised Finish', hex: '#8F969A' },
        ],
        styles: [{ key: 'mesh_358', label: '358 Anti-Climb Welded Mesh' }],
      },
      palisade: {
        label: 'Steel Palisade',
        sector: 'Commercial & High-Security',
        defaultColor: '#2C3236',
        description: 'Heavy D-section steel pales with tamper-resistant fixings.',
        colors: [
          { name: 'Anthracite Grey', hex: '#2C3236' },
          { name: 'Jet Black', hex: '#1B1D1F' },
          { name: 'Galvanised Steel', hex: '#949B9E' },
        ],
        styles: [{ key: 'palisade_d', label: 'D-Section Triple-Pointed' }],
      },
      automated_gate: {
        label: 'Automated Gate Line',
        sector: 'Domestic',
        defaultColor: '#7C4D30',
        description: 'Custom-built steel-chassis clad timber or commercial automated leaves.',
        colors: [
          { name: 'Cedar on Charcoal Steel', hex: '#965A38' },
          { name: 'Powder-Coated Slate', hex: '#26333B' },
        ],
        styles: [{ key: 'bi_parting_gate', label: 'Bi-Parting Entrance Leaf' }],
      },
    } satisfies Record<MaterialKey, MaterialConfigSpec>,
    gates: {
      none: { label: 'Boundary Run Only' },
      pedestrian: { label: 'Pedestrian Garden / Access Gate' },
      driveway: { label: 'Double Driveway / Vehicle Gate' },
    } satisfies Record<GateKey, { label: string }>,
  },
} as const;
