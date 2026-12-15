
type Variant = 0 | 1 | 2;

interface CoralReefDividerProps {
  variant?: Variant;
  /** Unique id prefix for SVG defs (multiple dividers on page) */
  index?: number;
}

/** Philippine reef silhouettes in dark inter-section bands (Visayas / Dauin) */
export default function CoralReefDivider({
  variant = 0,
  index = 0,
}: CoralReefDividerProps) {
  const uid = `r${index}-v${variant}`;
  const maskId = `coral-mask-${uid}`;
  const blurId = `coral-blur-${uid}`;
  const fadeId = `coral-fade-${uid}`;

  return (
    <div className="reef-separator" aria-hidden>
      <div className="reef-separator__wash reef-separator__wash--top" />
      <div className="reef-separator__wash reef-separator__wash--bottom" />

      <div className={`reef-separator__shelf reef-separator__shelf--v${variant}`}>
        <svg
          viewBox="0 0 1440 220"
          preserveAspectRatio="xMidYMax slice"
          className="reef-separator__svg"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter id={blurId} x="-12%" y="-12%" width="124%" height="124%">
              <feGaussianBlur stdDeviation="1.8" />
            </filter>
            <linearGradient id={fadeId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#000" stopOpacity="0" />
              <stop offset="25%" stopColor="#000" stopOpacity="0.5" />
              <stop offset="52%" stopColor="#000" stopOpacity="1" />
              <stop offset="80%" stopColor="#000" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#000" stopOpacity="0" />
            </linearGradient>
            <mask id={maskId}>
              <rect width="1440" height="220" fill={`url(#${fadeId})`} />
            </mask>
          </defs>

          <g mask={`url(#${maskId})`} filter={`url(#${blurId})`}>
            {variant === 0 && <VisayasReefA />}
            {variant === 1 && <VisayasReefB />}
            {variant === 2 && <DauinBlackReefC />}
          </g>
        </svg>
      </div>

      <div className="reef-separator__haze" />
    </div>
  );
}

function ReefBase() {
  return (
    <path
      d="M0 168 C160 152 320 178 480 162 C640 146 800 172 960 158 C1120 144 1280 170 1440 156 L1440 220 L0 220 Z"
      fill="#020202"
    />
  );
}

/** Acropora staghorn — common on Apo Island & Negros reefs */
function Staghorn({ x, h = 95 }: { x: number; h?: number }) {
  const base = 168;
  return (
    <g strokeLinecap="round" fill="none">
      <path
        d={`M${x} ${base} L${x + 8} ${base - h} L${x + 16} ${base}`}
        stroke="#243028"
        strokeWidth="9"
      />
      <path
        d={`M${x + 8} ${base - h * 0.55} L${x + 28} ${base - h * 0.72} L${x + 22} ${base - h * 0.35}`}
        stroke="#1a2820"
        strokeWidth="7"
      />
      <path
        d={`M${x + 8} ${base - h * 0.4} L${x - 14} ${base - h * 0.58} L${x - 6} ${base - h * 0.22}`}
        stroke="#1e2e24"
        strokeWidth="6"
      />
    </g>
  );
}

/** Table coral (Acropora hyacinthus plate) — Philippine shallow reef */
function TableCoral({ cx, cy, w = 90 }: { cx: number; cy: number; w?: number }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy + 8} rx={w * 0.12} ry={14} fill="#080808" />
      <ellipse
        cx={cx}
        cy={cy}
        rx={w * 0.5}
        ry={w * 0.14}
        fill="#0c1210"
        stroke="#2a3830"
        strokeWidth="2"
      />
      <path
        d={`M${cx - w * 0.35} ${cy} Q${cx} ${cy - 12} ${cx + w * 0.35} ${cy}`}
        stroke="#354840"
        strokeWidth="1.5"
        fill="none"
        opacity="0.6"
      />
    </g>
  );
}

/** Brain coral (Lobophyllia / Favia) — grooved Indo-Pacific massive coral */
function BrainCoral({ cx, cy, r = 36 }: { cx: number; cy: number; r?: number }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy + 6} rx={r * 0.85} ry={r * 0.55} fill="#0a0e0c" />
      <path
        d={`M${cx - r} ${cy} 
           Q${cx - r * 0.5} ${cy - r * 0.35} ${cx} ${cy - r * 0.15}
           Q${cx + r * 0.5} ${cy - r * 0.35} ${cx + r} ${cy}
           Q${cx + r * 0.55} ${cy + r * 0.4} ${cx} ${cy + r * 0.35}
           Q${cx - r * 0.55} ${cy + r * 0.4} ${cx - r} ${cy} Z`}
        fill="#101816"
        stroke="#2e3a34"
        strokeWidth="1.5"
      />
      <path
        d={`M${cx - r * 0.6} ${cy - r * 0.05} Q${cx - r * 0.2} ${cy + r * 0.15} ${cx + r * 0.15} ${cy - r * 0.08}
           M${cx + r * 0.25} ${cy + r * 0.12} Q${cx + r * 0.55} ${cy - r * 0.05} ${cx + r * 0.7} ${cy + r * 0.2}`}
        stroke="#253028"
        strokeWidth="1.2"
        fill="none"
        opacity="0.7"
      />
    </g>
  );
}

/** Gorgonian sea fan — common in PH marine sanctuaries */
function SeaFan({ cx, cy, h = 88 }: { cx: number; cy: number; h?: number }) {
  return (
    <g fill="none" strokeLinecap="round">
      <path d={`M${cx} ${cy} L${cx} ${cy - h}`} stroke="#1a1420" strokeWidth="4" />
      <path
        d={`M${cx} ${cy - h * 0.15} Q${cx - 42} ${cy - h * 0.45} ${cx - 38} ${cy - h * 0.85}
           M${cx} ${cy - h * 0.2} Q${cx + 40} ${cy - h * 0.5} ${cx + 36} ${cy - h * 0.9}
           M${cx} ${cy - h * 0.35} Q${cx - 28} ${cy - h * 0.65} ${cx - 22} ${cy - h}
           M${cx} ${cy - h * 0.38} Q${cx + 26} ${cy - h * 0.68} ${cx + 20} ${cy - h * 0.98}`}
        stroke="#221828"
        strokeWidth="3"
      />
    </g>
  );
}

/** Mushroom coral (Fungia) — solitary disk coral, PH reefs */
function MushroomCoral({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy + 10} rx={22} ry={8} fill="#060606" opacity="0.8" />
      <ellipse cx={cx} cy={cy} rx={38} ry={14} fill="#0e1010" stroke="#2a2e2c" strokeWidth="1.5" />
      <ellipse cx={cx} cy={cy - 2} rx={28} ry={9} fill="#161818" opacity="0.5" />
    </g>
  );
}

/** Dauin black coral (Antipatharia) — feathery branches */
function BlackCoral({ cx, cy, h = 100 }: { cx: number; cy: number; h?: number }) {
  return (
    <g fill="none" strokeLinecap="round">
      <path d={`M${cx} ${cy} L${cx + 2} ${cy - h}`} stroke="#0a0810" strokeWidth="5" />
      {[0.2, 0.35, 0.5, 0.65, 0.8].map((t, i) => (
        <path
          key={i}
          d={`M${cx + 2} ${cy - h * t} Q${cx - 22 - i * 3} ${cy - h * (t + 0.08)} ${cx - 32 - i * 4} ${cy - h * (t + 0.02)}
             M${cx + 2} ${cy - h * t} Q${cx + 24 + i * 2} ${cy - h * (t + 0.1)} ${cx + 34 + i * 3} ${cy - h * (t + 0.04)}`}
          stroke="#141018"
          strokeWidth={3.5 - i * 0.3}
        />
      ))}
    </g>
  );
}

/** Bubble coral (Plerogyra) — vesicle clusters, Indo-Pacific */
function BubbleCoral({ cx, cy }: { cx: number; cy: number }) {
  const bubbles = [
    [0, 0, 14],
    [-16, 4, 11],
    [14, 6, 10],
    [-8, -12, 9],
    [10, -10, 12],
    [0, -18, 8],
  ];
  return (
    <g>
      {bubbles.map(([dx, dy, r], i) => (
        <circle
          key={i}
          cx={cx + dx}
          cy={cy + dy}
          r={r}
          fill="#111318"
          stroke="#2a2838"
          strokeWidth="1"
        />
      ))}
    </g>
  );
}

/** Variant 0: classic Visayas shallow reef — staghorn + table + brain */
function VisayasReefA() {
  return (
    <>
      <ReefBase />
      <Staghorn x={70} h={88} />
      <Staghorn x={110} h={72} />
      <TableCoral cx={280} cy={148} w={100} />
      <BrainCoral cx={420} cy={152} r={34} />
      <Staghorn x={520} h={92} />
      <Staghorn x={558} h={78} />
      <TableCoral cx={720} cy={145} w={110} />
      <BrainCoral cx={880} cy={150} r={38} />
      <Staghorn x={980} h={85} />
      <Staghorn x={1018} h={95} />
      <TableCoral cx={1180} cy={147} w={95} />
      <BrainCoral cx={1320} cy={153} r={32} />
    </>
  );
}

/** Variant 1: sea fan + mushroom + bubble — sanctuary diversity */
function VisayasReefB() {
  return (
    <>
      <ReefBase />
      <SeaFan cx={140} cy={168} h={82} />
      <MushroomCoral cx={320} cy={158} />
      <BubbleCoral cx={480} cy={132} />
      <BrainCoral cx={620} cy={154} r={30} />
      <SeaFan cx={780} cy={168} h={90} />
      <TableCoral cx={940} cy={146} w={85} />
      <MushroomCoral cx={1100} cy={160} />
      <BubbleCoral cx={1260} cy={128} />
      <Staghorn x={1340} h={70} />
    </>
  );
}

/** Variant 2: Dauin black coral + staghorn + brain — muck/sanctuary mood */
function DauinBlackReefC() {
  return (
    <>
      <ReefBase />
      <BlackCoral cx={120} cy={168} h={95} />
      <BrainCoral cx={280} cy={155} r={36} />
      <Staghorn x={380} h={80} />
      <BlackCoral cx={540} cy={168} h={105} />
      <TableCoral cx={700} cy={144} w={105} />
      <BlackCoral cx={860} cy={168} h={98} />
      <BrainCoral cx={1020} cy={152} r={34} />
      <Staghorn x={1120} h={88} />
      <BlackCoral cx={1280} cy={168} h={92} />
      <MushroomCoral cx={1380} cy={162} />
    </>
  );
}
