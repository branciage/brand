import { lazy, Suspense, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, Check, DoorOpen, RotateCw, ShieldAlert } from 'lucide-react';
import {
  COMPANY_CONFIG,
  type FenceStyleKey,
  type GateKey,
  type MaterialKey,
} from '../config/company';
import {
  calculateSpecificationSummary,
  formatDesignSummary,
  mapMaterialToLeadFenceType,
  type FenceDesignConfig,
  type HeightMetres,
} from '../utils/pricing';
import { RevealHeadline } from '../components/RevealPrimitives';

const FenceConfigurator3D = lazy(() => import('../three/FenceConfigurator3D'));

const HEIGHT_OPTIONS: HeightMetres[] = [1.2, 1.5, 1.8, 2.4];

export default function DesignFencePage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialMaterialParam = searchParams.get('material') as MaterialKey | null;
  const initialGateParam = searchParams.get('gate') as GateKey | null;

  const initialMaterial: MaterialKey =
    initialMaterialParam && initialMaterialParam in COMPANY_CONFIG.configuratorSpecs.materials
      ? initialMaterialParam
      : 'slatted_timber';

  const initialMatSpec = COMPANY_CONFIG.configuratorSpecs.materials[initialMaterial];

  const [material, setMaterial] = useState<MaterialKey>(initialMaterial);
  const [style, setStyle] = useState<FenceStyleKey>(initialMatSpec.styles[0].key);
  const [heightM, setHeightM] = useState<HeightMetres>(1.8);
  const [colorHex, setColorHex] = useState<string>(initialMatSpec.defaultColor);
  const [colorName, setColorName] = useState<string>(initialMatSpec.colors[0].name);
  const [lengthM, setLengthM] = useState<number>(24);
  const [gate, setGate] = useState<GateKey>(
    initialGateParam && initialGateParam in COMPANY_CONFIG.configuratorSpecs.gates
      ? initialGateParam
      : 'driveway'
  );
  const [gateOpen, setGateOpen] = useState<boolean>(false);

  const handleMaterialChange = (nextMat: MaterialKey) => {
    const spec = COMPANY_CONFIG.configuratorSpecs.materials[nextMat];
    setMaterial(nextMat);
    setStyle(spec.styles[0].key);
    setColorHex(spec.defaultColor);
    setColorName(spec.colors[0].name);
  };

  const designConfig: FenceDesignConfig = useMemo(
    () => ({
      material,
      style,
      heightM,
      colorHex,
      colorName,
      lengthM,
      gate,
    }),
    [material, style, heightM, colorHex, colorName, lengthM, gate]
  );

  const specSummary = useMemo(
    () => calculateSpecificationSummary(designConfig),
    [designConfig]
  );
  const summaryText = useMemo(
    () => formatDesignSummary(designConfig, specSummary),
    [designConfig, specSummary]
  );

  const currentMatSpec = COMPANY_CONFIG.configuratorSpecs.materials[material];

  const handleSendDesign = () => {
    const fenceType = mapMaterialToLeadFenceType(material, gate);
    navigate(`/contact#estimate-form`, {
      state: {
        sector: specSummary.sector,
        fenceType,
        designSummary: summaryText,
      },
    });
  };

  return (
    <div className="bg-[#F7F7F6] py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-14">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#5B2F2C]">
            Interactive 3D Fence Builder
          </span>
          <RevealHeadline
            as="h1"
            immediate
            lines={['Get an estimate for yours', 'in live 3D before site survey']}
            className="mt-2 font-display text-3xl font-bold leading-[1.06] text-[#26333B] sm:text-4xl lg:text-[2.75rem]"
          />
          <p className="mt-3 text-base leading-relaxed text-[#525860]">
            Rotate the fence run in 3D, switch between domestic timber and commercial steel systems,
            and specify heights in metres to prepare your site-survey quotation request.
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* 3D Viewport */}
          <div className="elev-rest flex flex-col overflow-hidden rounded-3xl border border-[#E2E3E1] bg-[#EFEFEF] lg:col-span-7">
            <div
              className="relative h-[340px] w-full sm:h-[410px] lg:h-[440px]"
              data-testid="builder-3d-stage"
            >
              <Suspense
                fallback={
                  <div className="flex h-full items-center justify-center text-sm text-[#26333B]">
                    Preparing 3D builder...
                  </div>
                }
              >
                <FenceConfigurator3D config={designConfig} gateOpen={gateOpen} />
              </Suspense>

              <div className="pointer-events-none absolute left-4 top-4 rounded-xl border border-[#E2E3E1] bg-white/95 px-3 py-1.5 text-xs font-medium text-[#26333B]">
                <span className="inline-flex items-center gap-1.5">
                  <RotateCw className="h-3.5 w-3.5 text-[#5B2F2C]" aria-hidden="true" />
                  Drag to orbit 3D view
                </span>
              </div>

              {gate !== 'none' && (
                <button
                  type="button"
                  onClick={() => setGateOpen((v) => !v)}
                  className="btn-latch absolute bottom-4 left-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#26333B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5B2F2C]"
                >
                  <DoorOpen className="h-4 w-4 text-[#D7A27C]" aria-hidden="true" />
                  <span>{gateOpen ? 'Close Gate' : 'Swing Gate Open'}</span>
                </button>
              )}
            </div>

            {/* Technical Specification Summary Bar (Zero Invented Pricing) */}
            <div className="border-t border-[#E2E3E1] bg-white p-5 sm:p-6">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#5B2F2C]">
                    Specification Preview · {specSummary.sector}
                  </span>
                  <div
                    className="mt-1 font-display text-2xl font-bold tabular-nums text-[#26333B] sm:text-3xl"
                    data-testid="configurator-estimate"
                  >
                    {specSummary.bayCount} bays · {specSummary.postCount} posts
                  </div>
                </div>
                <div className="font-mono text-xs font-semibold text-[#525860] sm:text-right">
                  {lengthM} m run · {heightM.toFixed(1)} m height · {specSummary.bayWidthM} m centres
                </div>
              </div>

              <div className="mt-4 grid gap-2 border-t border-[#EFEFEF] pt-4 text-xs text-[#525860] sm:grid-cols-2">
                <div className="flex items-start gap-2">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5B2F2C]" aria-hidden="true" />
                  <span>{specSummary.hardwareSpec}</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5B2F2C]" aria-hidden="true" />
                  <span>{specSummary.timberOrFinishNote}</span>
                </div>
              </div>

              <p className="mt-3 border-t border-[#EFEFEF] pt-3 text-xs leading-relaxed text-[#525860]">
                {specSummary.quotationStatus}. Pricing depends on specification, ground levels, and
                site access, so we never publish guessed online totals.
              </p>
            </div>
          </div>

          {/* Control Panel */}
          <div className="elev-rest space-y-6 rounded-3xl border border-[#E2E3E1] bg-white p-6 sm:p-7 lg:col-span-5">
            {/* Material */}
            <div>
              <span className="block text-sm font-semibold text-[#26333B]">
                1. System / Material
              </span>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {(Object.keys(COMPANY_CONFIG.configuratorSpecs.materials) as MaterialKey[]).map(
                  (key, index) => {
                    const spec = COMPANY_CONFIG.configuratorSpecs.materials[key];
                    const active = material === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleMaterialChange(key)}
                        className={`min-h-[44px] rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                          index === 4 ? 'col-span-2' : ''
                        } ${
                          active
                            ? 'border-[#26333B] bg-[#26333B] text-white'
                            : 'border-[#E2E3E1] bg-[#F7F7F6] text-[#181A1C] hover:border-[#5B2F2C]'
                        }`}
                      >
                        <span className="block">{spec.label}</span>
                        <span
                          className={`mt-0.5 block text-[10px] font-normal ${
                            active ? 'text-white/75' : 'text-[#525860]'
                          }`}
                        >
                          {spec.sector}
                        </span>
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            {/* Style */}
            <div>
              <span className="block text-sm font-semibold text-[#26333B]">2. Panel Style</span>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {currentMatSpec.styles.map((st) => {
                  const active = style === st.key;
                  return (
                    <button
                      key={st.key}
                      type="button"
                      onClick={() => setStyle(st.key)}
                      className={`min-h-[40px] rounded-xl border px-3 py-2 text-xs font-medium transition-colors ${
                        active
                          ? 'border-[#5B2F2C] bg-[#5B2F2C]/10 font-semibold text-[#5B2F2C]'
                          : 'border-[#E2E3E1] bg-white text-[#525860] hover:border-[#26333B]'
                      }`}
                    >
                      {st.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Height in Metres */}
            <div>
              <span className="block text-sm font-semibold text-[#26333B]">
                3. Fence Height (metres)
              </span>
              <div className="mt-2.5 grid grid-cols-4 gap-2">
                {HEIGHT_OPTIONS.map((h) => {
                  const active = heightM === h;
                  return (
                    <button
                      key={h}
                      type="button"
                      onClick={() => setHeightM(h)}
                      className={`min-h-[44px] rounded-xl border font-mono text-xs font-semibold tabular-nums transition-colors ${
                        active
                          ? 'border-[#26333B] bg-[#26333B] text-white'
                          : 'border-[#E2E3E1] bg-[#F7F7F6] text-[#181A1C] hover:border-[#5B2F2C]'
                      }`}
                    >
                      {h.toFixed(1)} m
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Finish */}
            <div>
              <span className="block text-sm font-semibold text-[#26333B]">
                4. Finish · {colorName}
              </span>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {currentMatSpec.colors.map((c) => {
                  const active = colorHex === c.hex;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => {
                        setColorHex(c.hex);
                        setColorName(c.name);
                      }}
                      aria-label={`Select colour ${c.name}`}
                      className={`flex min-h-[40px] items-center gap-2 rounded-xl border px-3 py-1.5 text-xs transition-colors ${
                        active
                          ? 'border-[#26333B] bg-[#F7F7F6] ring-1 ring-[#5B2F2C]'
                          : 'border-[#E2E3E1] bg-white hover:border-[#5B2F2C]'
                      }`}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-[#26333B]/25"
                        style={{ backgroundColor: c.hex }}
                        aria-hidden="true"
                      />
                      <span className="font-medium text-[#181A1C]">{c.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Length in Metres */}
            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="fence-length-range"
                  className="text-sm font-semibold text-[#26333B]"
                >
                  5. Perimeter Length
                </label>
                <span className="font-mono text-sm font-semibold tabular-nums text-[#5B2F2C]">
                  {lengthM} linear metres
                </span>
              </div>
              <input
                id="fence-length-range"
                type="range"
                min={5}
                max={120}
                step={1}
                value={lengthM}
                onChange={(e) => setLengthM(Number(e.target.value))}
                className="mt-2.5 h-2 w-full cursor-pointer accent-[#5B2F2C]"
              />
              <div className="mt-1 flex justify-between font-mono text-[11px] text-[#525860]">
                <span>5 m</span>
                <span>60 m</span>
                <span>120 m</span>
              </div>
            </div>

            {/* Gate */}
            <div>
              <span className="block text-sm font-semibold text-[#26333B]">6. Gate Access</span>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {(Object.keys(COMPANY_CONFIG.configuratorSpecs.gates) as GateKey[]).map((gKey) => {
                  const active = gate === gKey;
                  const shortLabel =
                    gKey === 'none'
                      ? 'Boundary Only'
                      : gKey === 'pedestrian'
                        ? 'Garden Gate'
                        : 'Driveway Gate';
                  return (
                    <button
                      key={gKey}
                      type="button"
                      onClick={() => {
                        setGate(gKey);
                        if (gKey === 'none') setGateOpen(false);
                      }}
                      className={`min-h-[44px] rounded-xl border px-2 py-2 text-xs font-semibold transition-colors ${
                        active
                          ? 'border-[#26333B] bg-[#26333B] text-white'
                          : 'border-[#E2E3E1] bg-[#F7F7F6] text-[#181A1C] hover:border-[#5B2F2C]'
                      }`}
                    >
                      {shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Demo Enquiry Trigger */}
            <div className="space-y-3 border-t border-[#E2E3E1] pt-5">
              <button
                type="button"
                onClick={handleSendDesign}
                className="btn-latch flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#5B2F2C] px-5 py-3 text-sm font-semibold text-white hover:bg-[#492523]"
              >
                <span>Take specification to Demo Enquiry</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <div className="flex items-start gap-2 text-[11px] leading-relaxed text-[#525860]">
                <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5B2F2C]" aria-hidden="true" />
                <span>
                  Concept estimator only — no pricing invented and no personal data is collected.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
