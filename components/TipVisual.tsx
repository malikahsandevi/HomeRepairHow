/**
 * Labeled SVG scenes for Repair Tips blog posts — same handbook
 * diagram system as GuideVisual (gv-* classes): bold shapes, big
 * labels, numbered badges, action arrows, right/wrong marks.
 * variant "diagram" = labeled; "thumb" = no labels, simple.
 */
import GuideVisual from '@/components/GuideVisual';

const GUIDE_SLUGS = new Set([
  'fix-a-running-toilet', 'unclog-a-sink-drain', 'unclog-a-toilet',
  'replace-a-shower-head', 'patch-a-small-hole-in-drywall', 'recaulk-a-bathtub',
  'fix-a-squeaky-door', 'fix-a-loose-door-handle', 'reset-a-gfci-outlet',
  'replace-a-smoke-alarm-battery',
]);

function Label({ x, y, tx, ty, text, anchor = 'start' }: {
  x: number; y: number; tx: number; ty: number; text: string;
  anchor?: 'start' | 'middle' | 'end';
}) {
  return (
    <g>
      <line x1={x} y1={y + 7} x2={tx} y2={ty} className="gv-leader" />
      <circle cx={tx} cy={ty} r="3.5" className="gv-dot" />
      <text x={x} y={y} textAnchor={anchor} className="gv-label">{text}</text>
    </g>
  );
}
function Badge({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="13" className="gv-badge" />
      <text x={x} y={y + 5} textAnchor="middle" className="gv-badge-text">{n}</text>
    </g>
  );
}
function Action({ d, hx, hy, deg = 0 }: { d: string; hx: number; hy: number; deg?: number }) {
  return (
    <g>
      <path d={d} className="gv-action" />
      <path d="M0 -9 L16 0 L0 9 z" className="gv-action-head" transform={`translate(${hx} ${hy}) rotate(${deg})`} />
    </g>
  );
}
function Mark({ x, y, ok }: { x: number; y: number; ok: boolean }) {
  return (
    <g>
      <circle cx={x} cy={y} r="12" className={ok ? 'gv-mark-ok' : 'gv-mark-bad'} />
      {ok
        ? <path d={`M${x - 6} ${y} l4.5 4.5 L${x + 7} ${y - 5}`} className="gv-mark-line" />
        : <path d={`M${x - 5} ${y - 5} L${x + 5} ${y + 5} M${x + 5} ${y - 5} L${x - 5} ${y + 5}`} className="gv-mark-line" />}
    </g>
  );
}

type SceneProps = { labels: boolean };

function Shutoff({ labels }: SceneProps) {
  return (
    <g>
      <path d="M40 210 h320" className="gv-pipe" />
      <rect x="176" y="150" width="48" height="70" rx="8" className="gv-part" />
      <line x1="200" y1="150" x2="200" y2="104" className="gv-pipe" />
      <circle cx="200" cy="82" r="40" className="gv-fix" />
      <path d="M200 48 v68 M166 82 h68 M176 58 l48 48 M224 58 l-48 48" className="gv-line-strong" />
      <circle cx="200" cy="82" r="10" className="gv-part" />
      <path d="M96 210 v44 M304 210 v44" className="gv-pipe" />
      {labels && <>
        <Label x={18} y={60} tx={164} ty={72} text="Turn off" />
        <Label x={382} y={196} tx={300} ty={208} text="Main pipe" anchor="end" />
        <Badge x={262} y={52} n={1} />
        <Action d="M252 96 a58 58 0 0 1 -22 34" hx={226} hy={134} deg={128} />
        <Mark x={322} y={96} ok />
      </>}
    </g>
  );
}

function PlungerTypes({ labels }: SceneProps) {
  return (
    <g>
      <line x1="200" y1="30" x2="200" y2="272" className="gv-chain" />
      <line x1="104" y1="52" x2="104" y2="186" className="gv-handle" />
      <path d="M52 232 q6 -48 52 -48 q46 0 52 48 q-52 14 -104 0 z" className="gv-part" />
      <line x1="296" y1="52" x2="296" y2="172" className="gv-handle" />
      <path d="M244 218 q6 -48 52 -48 q46 0 52 48 l-18 6 h-68 z" className="gv-fix" />
      <path d="M268 224 h56 l-6 30 h-44 z" className="gv-fix" />
      {labels && <>
        <Label x={104} y={272} tx={104} ty={238} text="Sink: flat" anchor="middle" />
        <Label x={296} y={288} tx={296} ty={258} text="Toilet: flange" anchor="middle" />
        <Badge x={158} y={84} n={1} /><Badge x={350} y={84} n={2} />
        <Mark x={104} y={130} ok /><Mark x={296} y={130} ok />
      </>}
    </g>
  );
}

function Pressure({ labels }: SceneProps) {
  return (
    <g>
      <path d="M60 240 h280" className="gv-pipe" />
      <rect x="176" y="170" width="48" height="70" className="gv-part" />
      <circle cx="200" cy="118" r="72" className="gv-body" />
      <path d="M146 150 a62 62 0 0 1 108 0" className="gv-motion" />
      <line x1="200" y1="118" x2="158" y2="84" className="gv-action" />
      <circle cx="200" cy="118" r="9" className="gv-fix" />
      {[150, 175, 200, 225, 250].map((x) => <line key={x} x1={x} y1="62" x2={x} y2="76" className="gv-line-strong" />)}
      {labels && <>
        <Label x={18} y={70} tx={140} ty={92} text="Low" />
        <Label x={382} y={70} tx={262} ty={92} text="Normal" anchor="end" />
        <Badge x={292} y={150} n={1} />
        <Mark x={118} y={196} ok={false} />
      </>}
    </g>
  );
}

function FaucetDrip({ labels }: SceneProps) {
  return (
    <g>
      <path d="M120 240 V96 q0 -34 36 -34 h70" className="gv-pipe" />
      <path d="M226 62 v34" className="gv-pipe" />
      <path d="M84 96 h72" className="gv-line-strong" />
      <circle cx="120" cy="252" r="8" className="gv-part" />
      {[126, 162, 198].map((y) => <path key={y} d={`M226 ${y} q13 18 0 27 q-13 -9 0 -27 z`} className="gv-drop-fill" />)}
      <path d="M176 252 h100 l-12 34 h-76 z" className="gv-part" />
      <path d="M186 258 h80" className="gv-waterline" />
      {labels && <>
        <Label x={18} y={52} tx={150} ty={62} text="Drip" />
        <Label x={382} y={150} tx={240} ty={166} text="All day" anchor="end" />
        <Badge x={292} y={84} n={1} />
        <Action d="M262 110 v52" hx={262} hy={168} deg={90} />
        <Mark x={330} y={252} ok={false} />
      </>}
    </g>
  );
}

function Disposal({ labels }: SceneProps) {
  return (
    <g>
      <line x1="40" y1="104" x2="360" y2="104" className="gv-line-strong" />
      <path d="M96 104 h208 l-26 52 h-156 z" className="gv-body" />
      <rect x="150" y="156" width="100" height="104" rx="16" className="gv-part" />
      <ellipse cx="200" cy="156" rx="50" ry="12" className="gv-fix" />
      <path d="M200 260 v26 M164 286 h72" className="gv-pipe" />
      <path d="M286 66 q26 22 8 44" className="gv-line" />
      {labels && <>
        <Label x={18} y={70} tx={130} ty={96} text="Food scraps" />
        <Label x={382} y={200} tx={252} ty={206} text="Disposal" anchor="end" />
        <Badge x={282} y={140} n={1} />
        <Mark x={112} y={210} ok={false} />
        <Label x={18} y={262} tx={104} ty={222} text="No hands" />
      </>}
    </g>
  );
}

function CaulkTube({ labels }: SceneProps) {
  return (
    <g>
      {[110, 290].map((cx, i) => (
        <g key={cx}>
          <path d={`M${cx - 18} 96 l18 -52 18 52 z`} className="gv-part" />
          <rect x={cx - 42} y="96" width="84" height="150" rx="10" className={i ? 'gv-fix' : 'gv-part'} />
          <rect x={cx - 42} y="140" width="84" height="42" className={i ? 'gv-part' : 'gv-accent-fill'} />
        </g>
      ))}
      <text x="110" y="167" textAnchor="middle" className="gv-button-label">CAULK</text>
      <text x="290" y="167" textAnchor="middle" className="gv-button-label">SILICONE</text>
      {labels && <>
        <Label x={110} y={282} tx={110} ty={252} text="Paintable" anchor="middle" />
        <Label x={290} y={282} tx={290} ty={252} text="Wet areas" anchor="middle" />
        <Badge x={168} y={84} n={1} /><Badge x={348} y={84} n={2} />
      </>}
    </g>
  );
}

function PaintRoller({ labels }: SceneProps) {
  return (
    <g>
      <rect x="52" y="36" width="250" height="228" rx="6" className="gv-body" />
      <rect x="150" y="110" width="92" height="74" className="gv-water" />
      <rect x="232" y="76" width="118" height="44" rx="20" className="gv-fix" />
      <path d="M291 120 v34 q0 16 -16 16 h-8 v66" className="gv-handle" />
      <rect x="252" y="236" width="30" height="44" rx="12" className="gv-handle-fill" />
      {labels && <>
        <Label x={18} y={70} tx={90} ty={90} text="Old paint" />
        <Label x={382} y={60} tx={340} ty={82} text="Roller" anchor="end" />
        <Badge x={128} y={100} n={1} />
        <Action d="M196 96 v84" hx={196} hy={186} deg={90} />
        <Mark x={196} y={226} ok />
      </>}
    </g>
  );
}

function NailHole({ labels }: SceneProps) {
  return (
    <g>
      <rect x="46" y="36" width="220" height="228" rx="6" className="gv-body" />
      {[[110, 96], [190, 150], [130, 210]].map(([x, y]) => (
        <g key={x}><circle cx={x} cy={y} r="9" className="gv-hole" /><circle cx={x} cy={y} r="3" className="gv-fix" /></g>
      ))}
      <path d="M282 150 l64 -28 14 34 -62 30 z" className="gv-part" />
      <rect x="336" y="104" width="40" height="16" rx="8" transform="rotate(-24 356 112)" className="gv-handle-fill" />
      <ellipse cx="316" cy="238" rx="44" ry="18" className="gv-part" />
      <ellipse cx="316" cy="232" rx="34" ry="12" className="gv-water" />
      {labels && <>
        <Label x={18} y={64} tx={104} ty={90} text="Nail holes" />
        <Label x={382} y={196} tx={330} ty={172} text="Filler" anchor="end" />
        <Badge x={236} y={84} n={1} />
        <Action d="M268 196 q-40 8 -76 -6" hx={186} hy={188} deg={190} />
        <Mark x={316} y={278} ok />
      </>}
    </g>
  );
}

function Grout({ labels }: SceneProps) {
  return (
    <g>
      {[52, 140, 228].map((x) => [40, 128, 216].map((y) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="80" height="80" className="gv-tile" />
      )))}
      <path d="M262 70 l74 74" className="gv-handle" />
      <rect x="300" y="108" width="58" height="30" rx="8" transform="rotate(45 329 123)" className="gv-fix" />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={306 + i * 12} y1={150 + i * 2} x2={292 + i * 12} y2={176 + i * 2} className="gv-line-strong" />)}
      {labels && <>
        <Label x={18} y={300} tx={130} ty={252} text="Grout lines" />
        <Badge x={356} y={60} n={1} />
        <Action d="M330 190 q-34 10 -62 2" hx={262} hy={192} deg={186} />
        <Mark x={96} y={84} ok />
      </>}
    </g>
  );
}

function Picture({ labels }: SceneProps) {
  return (
    <g>
      {[110, 290].map((x) => <line key={x} x1={x} y1="24" x2={x} y2="276" className="gv-stud" />)}
      <rect x="92" y="66" width="216" height="150" rx="6" className="gv-body" />
      <rect x="112" y="86" width="176" height="110" className="gv-water" />
      <circle cx="248" cy="118" r="17" className="gv-fix" />
      <path d="M112 196 l62 -52 44 34 34 -26 36 44 z" className="gv-part" />
      <rect x="146" y="236" width="108" height="20" rx="10" className="gv-part" />
      <circle cx="200" cy="246" r="7" className="gv-light" />
      {labels && <>
        <Label x={18} y={52} tx={106} ty={70} text="Stud" />
        <Label x={382} y={52} tx={294} ty={70} text="Stud" anchor="end" />
        <Badge x={330} y={120} n={1} />
        <Mark x={200} y={282} ok />
      </>}
    </g>
  );
}

function Wallpaper({ labels }: SceneProps) {
  return (
    <g>
      <rect x="62" y="30" width="236" height="240" className="gv-tile" />
      {[110, 170, 230].map((y) => <line key={y} x1="62" y1={y} x2="298" y2={y} className="gv-line" />)}
      <path d="M298 30 q66 30 44 96 q-14 44 -62 40 l18 -136 z" className="gv-fix" />
      <path d="M298 30 q40 66 0 136" className="gv-line" />
      <rect x="92" y="216" width="86" height="34" rx="8" className="gv-part" />
      <path d="M104 216 q31 -22 62 0" className="gv-line" />
      {labels && <>
        <Label x={382} y={70} tx={330} ty={84} text="Peeling" anchor="end" />
        <Label x={18} y={196} tx={104} ty={222} text="Paste" />
        <Badge x={330} y={196} n={1} />
        <Action d="M336 210 q-24 -22 -44 -26" hx={286} hy={183} deg={196} />
        <Mark x={238} y={262} ok />
      </>}
    </g>
  );
}

function Floorboard({ labels }: SceneProps) {
  return (
    <g>
      {[70, 122, 174, 226].map((y, i) => (
        <path key={y} d={`M36 ${y} h328 l-14 38 H50 z`} className={i === 1 ? 'gv-fix' : 'gv-part'} />
      ))}
      <path d="M150 96 q14 -22 34 -8 M214 88 q16 -18 32 -4" className="gv-motion" />
      <circle cx="320" cy="140" r="10" className="gv-part" />
      <path d="M314 140 h12 M320 134 v12" className="gv-line" />
      {labels && <>
        <Label x={18} y={56} tx={150} ty={88} text="Squeak" />
        <Label x={382} y={200} tx={322} ty={152} text="Screw" anchor="end" />
        <Badge x={96} y={140} n={1} />
        <Action d="M200 196 v30" hx={200} hy={232} deg={90} />
      </>}
    </g>
  );
}

function WindowScene({ labels }: SceneProps) {
  return (
    <g>
      <rect x="86" y="30" width="228" height="224" rx="8" className="gv-body" />
      <line x1="200" y1="30" x2="200" y2="254" className="gv-line-strong" />
      <line x1="86" y1="142" x2="314" y2="142" className="gv-line-strong" />
      <path d="M98 242 h204 v-52 q-50 18 -102 0 q-52 -18 -102 0 z" className="gv-water" />
      {[[130, 90], [168, 112], [246, 84], [276, 116], [140, 180], [262, 184]].map(([x, y]) => (
        <path key={x} d={`M${x} ${y} q9 13 0 20 q-9 -7 0 -20 z`} className="gv-drop-fill" />
      ))}
      <rect x="66" y="254" width="268" height="18" rx="6" className="gv-part" />
      {labels && <>
        <Label x={18} y={66} tx={124} ty={88} text="Drops" />
        <Label x={382} y={220} tx={300} ty={226} text="Wipe dry" anchor="end" />
        <Badge x={342} y={80} n={1} />
        <Mark x={200} y={292} ok />
      </>}
    </g>
  );
}

function Latch({ labels }: SceneProps) {
  return (
    <g>
      <rect x="52" y="40" width="120" height="220" rx="6" className="gv-body" />
      <rect x="172" y="126" width="66" height="34" className="gv-fix" />
      <path d="M238 126 l30 17 -30 17 z" className="gv-fix" />
      <rect x="292" y="52" width="56" height="196" rx="6" className="gv-part" />
      <rect x="292" y="118" width="30" height="52" className="gv-hole" />
      <circle cx="100" cy="143" r="16" className="gv-part" />
      {labels && <>
        <Label x={18} y={70} tx={80} ty={110} text="Door" />
        <Label x={382} y={70} tx={330} ty={100} text="Frame" anchor="end" />
        <Badge x={206} y={100} n={1} />
        <Action d="M196 196 h64" hx={266} hy={196} deg={0} />
        <Mark x={320} y={276} ok />
      </>}
    </g>
  );
}

function CabinetHinge({ labels }: SceneProps) {
  return (
    <g>
      <rect x="60" y="40" width="150" height="220" rx="6" className="gv-part" />
      <g transform="rotate(3 226 150)">
        <rect x="226" y="48" width="128" height="204" rx="6" className="gv-body" />
        <rect x="246" y="70" width="88" height="160" rx="5" className="gv-panel-inset" />
      </g>
      {[92, 208].map((y) => (
        <g key={y}>
          <rect x="196" y={y} width="44" height="30" rx="6" className="gv-fix" />
          <circle cx="218" cy={y + 15} r="8" className="gv-part" />
          <path d={`M212 ${y + 15} h12`} className="gv-line" />
        </g>
      ))}
      {labels && <>
        <Label x={18} y={66} tx={80} ty={90} text="Cabinet" />
        <Label x={382} y={66} tx={330} ty={90} text="Sagging door" anchor="end" />
        <Badge x={218} y={66} n={1} />
        <Action d="M262 84 a30 30 0 0 1 16 18" hx={280} hy={106} deg={58} />
        <Mark x={290} y={282} ok />
      </>}
    </g>
  );
}

function Lock({ labels }: SceneProps) {
  return (
    <g>
      <rect x="118" y="128" width="164" height="128" rx="18" className="gv-fix" />
      <path d="M156 128 v-26 a44 44 0 0 1 88 0 v26" className="gv-pipe" />
      <circle cx="200" cy="178" r="19" className="gv-hole" />
      <path d="M200 190 v30" className="gv-line-strong" />
      <path d="M306 84 l44 44 M338 116 l20 -4 -4 20" className="gv-handle" />
      {[0, 1, 2].map((i) => <circle key={i} cx={292 + i * 16} cy={196 + i * 12} r="5" className="gv-dot" />)}
      {labels && <>
        <Label x={18} y={110} tx={150} ty={140} text="Lock" />
        <Label x={382} y={250} tx={322} ty={224} text="Graphite" anchor="end" />
        <Badge x={306} y={66} n={1} />
        <Action d="M322 150 q-40 18 -78 16" hx={238} hy={166} deg={182} />
        <Mark x={96} y={252} ok={false} />
        <Label x={18} y={292} tx={88} ty={264} text="Not oil" />
      </>}
    </g>
  );
}

function Weatherstrip({ labels }: SceneProps) {
  return (
    <g>
    <rect x="70" y="30" width="190" height="244" rx="6" className="gv-body" />
      <rect x="92" y="54" width="146" height="196" rx="5" className="gv-panel-inset" />
      <rect x="260" y="30" width="26" height="244" className="gv-fix" />
      <path d="M316 226 h34 l-6 44 h-22 z" className="gv-part" />
      <path d="M333 226 q16 -24 0 -44 q-16 20 0 44 z" className="gv-drop-fill" />
      <path d="M292 196 q22 -8 34 4" className="gv-motion" />
      {labels && <>
        <Label x={18} y={64} tx={90} ty={90} text="Door" />
        <Label x={382} y={64} tx={280} ty={90} text="Gap" anchor="end" />
        <Badge x={273} y={292} n={1} />
        <Action d="M300 168 q24 -4 36 8" hx={342} hy={178} deg={24} />
        <Mark x={356} y={120} ok={false} />
      </>}
    </g>
  );
}

function Drawer({ labels }: SceneProps) {
  return (
    <g>
      <rect x="52" y="62" width="220" height="176" rx="8" className="gv-part" />
      <rect x="92" y="96" width="240" height="108" rx="8" className="gv-body" />
      <rect x="92" y="96" width="240" height="30" className="gv-fix" />
      <path d="M176 150 h72" className="gv-handle" />
      <path d="M92 222 h240" className="gv-line-strong" />
      {[120, 160, 200, 240, 280].map((x) => <circle key={x} cx={x} cy="222" r="6" className="gv-part" />)}
      {labels && <>
        <Label x={18} y={52} tx={90} ty={80} text="Drawer" />
        <Label x={382} y={252} tx={300} ty={228} text="Slides" anchor="end" />
        <Badge x={356} y={84} n={1} />
        <Action d="M250 262 h70" hx={326} hy={262} deg={0} />
        <Mark x={212} y={170} ok />
      </>}
    </g>
  );
}

function ToiletSeat({ labels }: SceneProps) {
  return (
    <g>
      <ellipse cx="200" cy="158" rx="132" ry="104" className="gv-body" />
      <ellipse cx="200" cy="166" rx="88" ry="68" className="gv-water" />
      <rect x="104" y="38" width="192" height="34" rx="12" className="gv-part" />
      {[140, 260].map((x) => (
        <g key={x}><circle cx={x} cy="55" r="14" className="gv-fix" /><path d={`M${x - 8} 55 h16`} className="gv-line" /></g>
      ))}
      <path d="M84 262 q30 -18 58 -6 M316 262 q-30 -18 -58 -6" className="gv-motion" />
      {labels && <>
        <Label x={18} y={40} tx={132} ty={50} text="Bolts" />
        <Label x={382} y={40} tx={268} ty={50} text="Tighten" anchor="end" />
        <Badge x={200} y={104} n={1} />
        <Action d="M282 82 a30 30 0 0 1 14 20" hx={298} hy={106} deg={62} />
        <Mark x={200} y={286} ok />
      </>}
    </g>
  );
}

function Breaker({ labels }: SceneProps) {
  return (
    <g>
      <rect x="104" y="28" width="192" height="244" rx="12" className="gv-body" />
      {[64, 116, 168, 220].map((y, row) => [140, 214].map((x, col) => {
        const tripped = row === 1 && col === 1;
        return (
          <g key={`${x}-${y}`}>
            <rect x={x} y={y} width="46" height="34" rx="6" className={tripped ? 'gv-fix' : 'gv-part'} />
            <rect x={x + (tripped ? 24 : 6)} y={y + 8} width="16" height="18" rx="4" className="gv-button-dark" />
          </g>
        );
      }))}
      {labels && <>
        <Label x={18} y={70} tx={136} ty={92} text="Panel" />
        <Label x={382} y={140} tx={262} ty={132} text="Tripped" anchor="end" />
        <Badge x={330} y={96} n={1} />
        <Mark x={330} y={230} ok={false} />
        <Label x={382} y={272} tx={336} ty={242} text="Call a pro" anchor="end" />
      </>}
    </g>
  );
}

function ExtensionCord({ labels }: SceneProps) {
  return (
    <g>
      <circle cx="168" cy="150" r="86" className="gv-pipe" />
      <circle cx="168" cy="150" r="54" className="gv-pipe" />
      <path d="M232 104 q70 -34 96 18" className="gv-pipe" />
      <rect x="318" y="106" width="48" height="36" rx="8" className="gv-part" />
      <path d="M330 106 v-22 M354 106 v-22" className="gv-line-strong" />
      <path d="M52 262 h296" className="gv-line-strong" />
      <path d="M76 262 q40 -18 80 0 q40 18 80 0 q40 -18 80 0" className="gv-motion" />
      {labels && <>
        <Label x={18} y={52} tx={120} ty={84} text="Temporary only" />
        <Label x={382} y={200} tx={336} ty={150} text="Plug" anchor="end" />
        <Badge x={282} y={64} n={1} />
        <Mark x={200} y={292} ok={false} />
        <Label x={200} y={292} tx={200} ty={268} text="" anchor="middle" />
      </>}
    </g>
  );
}

function NightLight({ labels }: SceneProps) {
  return (
    <g>
      <rect x="70" y="70" width="110" height="170" rx="14" className="gv-body" />
      <line x1="104" y1="112" x2="104" y2="132" className="gv-slot" />
      <line x1="146" y1="112" x2="146" y2="132" className="gv-slot" />
      <circle cx="125" cy="196" r="30" className="gv-fix" />
      <path d="M125 150 v-16 M92 164 l-12 -12 M158 164 l12 -12" className="gv-action" />
      <path d="M292 62 a58 58 0 1 0 44 88 a46 46 0 1 1 -44 -88 z" className="gv-part" />
      {labels && <>
        <Label x={18} y={52} tx={96} ty={86} text="LED" />
        <Label x={382} y={196} tx={322} ty={150} text="Night" anchor="end" />
        <Badge x={212} y={210} n={1} />
        <Mark x={212} y={262} ok />
      </>}
    </g>
  );
}

function Toolkit({ labels }: SceneProps) {
  return (
    <g>
      <path d="M150 104 a50 34 0 0 1 100 0" className="gv-pipe" />
      <rect x="62" y="104" width="276" height="140" rx="14" className="gv-fix" />
      <rect x="62" y="150" width="276" height="20" className="gv-part" />
      <rect x="176" y="140" width="48" height="40" rx="8" className="gv-part" />
      <path d="M110 104 l-26 -52 M286 104 l30 -58" className="gv-handle" />
      <circle cx="80" cy="46" r="13" className="gv-part" />
      <path d="M300 34 h34 M317 34 v28" className="gv-line-strong" />
      {labels && <>
        <Label x={30} y={274} tx={110} ty={248} text="10 tools" />
        <Label x={370} y={274} tx={300} ty={248} text="One box" anchor="end" />
        <Badge x={200} y={216} n={1} />
        <Mark x={356} y={120} ok />
      </>}
    </g>
  );
}

function CalendarScene({ labels }: SceneProps) {
  return (
    <g>
      <rect x="76" y="44" width="248" height="222" rx="12" className="gv-body" />
      <rect x="76" y="44" width="248" height="52" className="gv-fix" />
      {[130, 270].map((x) => <rect key={x} x={x} y="28" width="14" height="36" rx="7" className="gv-part" />)}
      {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => (
        <rect key={`${r}-${c}`} x={100 + c * 54} y={118 + r * 46} width="38" height="32" rx="5" className="gv-part" />
      )))}
      <path d="M108 134 l7 7 13 -14 M216 180 l7 7 13 -14 M270 226 l7 7 13 -14" className="gv-action" />
      {labels && <>
        <Label x={18} y={40} tx={110} ty={62} text="Each season" />
        <Badge x={348} y={120} n={1} />
        <Mark x={348} y={240} ok />
      </>}
    </g>
  );
}

function HvacFilter({ labels }: SceneProps) {
  return (
    <g>
      <rect x="70" y="52" width="220" height="196" rx="8" className="gv-body" />
      {[96, 124, 152, 180, 208, 236, 264].map((x) => (
        <path key={x} d={`M${x} 62 l14 88 l-14 88`} className="gv-line" />
      ))}
      <path d="M96 150 h150" className="gv-action" />
      <path d="M0 -10 L18 0 L0 10 z" className="gv-action-head" transform="translate(252 150)" />
      <text x="180" y="286" textAnchor="middle" className="gv-label">AIR FLOW</text>
      {labels && <>
        <Label x={18} y={40} tx={100} ty={62} text="Filter" />
        <Label x={382} y={110} tx={292} ty={130} text="Arrow" anchor="end" />
        <Badge x={330} y={196} n={1} />
        <Mark x={330} y={248} ok />
      </>}
    </g>
  );
}

function DryerVent({ labels }: SceneProps) {
  return (
    <g>
      <rect x="52" y="62" width="168" height="196" rx="14" className="gv-body" />
      <circle cx="136" cy="162" r="58" className="gv-ring" />
      <circle cx="136" cy="162" r="40" className="gv-water" />
      <rect x="72" y="82" width="56" height="18" rx="6" className="gv-part" />
      <path d="M220 116 q78 -26 104 30 q18 40 -8 72" className="gv-pipe" />
      {[0, 1, 2].map((i) => <circle key={i} cx={272 + i * 26} cy={104 + i * 30} r="11" className="gv-fix" />)}
      <path d="M330 236 q18 -26 4 -48 q22 14 16 38 q-4 18 -20 10 z" className="gv-drop-fill" />
      {labels && <>
        <Label x={18} y={48} tx={92} ty={76} text="Dryer" />
        <Label x={382} y={76} tx={318} ty={108} text="Lint" anchor="end" />
        <Badge x={136} y={282} n={1} />
        <Action d="M238 196 q44 10 74 -8" hx={318} hy={186} deg={-16} />
        <Mark x={356} y={262} ok={false} />
      </>}
    </g>
  );
}

const TIP_SCENES: Record<string, (props: SceneProps) => React.ReactNode> = {
  shutoff: Shutoff, 'plunger-types': PlungerTypes, pressure: Pressure,
  'faucet-drip': FaucetDrip, disposal: Disposal, 'caulk-tube': CaulkTube,
  'paint-roller': PaintRoller, 'nail-hole': NailHole, grout: Grout,
  picture: Picture, wallpaper: Wallpaper, floorboard: Floorboard,
  window: WindowScene, latch: Latch, 'cabinet-hinge': CabinetHinge,
  lock: Lock, weatherstrip: Weatherstrip, drawer: Drawer,
  'toilet-seat': ToiletSeat, breaker: Breaker,
  'extension-cord': ExtensionCord, 'night-light': NightLight,
  toolkit: Toolkit, calendar: CalendarScene, 'hvac-filter': HvacFilter,
  'dryer-vent': DryerVent,
};

export const TIP_CAPTIONS: Record<string, string> = {
  shutoff: 'The big wheel valve on the main pipe stops all water. Turn it before a leak gets worse.',
  'plunger-types': 'Flat cup for sinks, flange cup for toilets — the shape makes the seal.',
  pressure: 'A gauge tells you if pressure is low everywhere or just at one fixture.',
  'faucet-drip': 'One drip, all day and night, adds up. Fix the washer or cartridge inside.',
  disposal: 'Food scraps only, cold water running — never put a hand inside.',
  'caulk-tube': 'Paintable caulk for walls, silicone where water splashes every day.',
  'paint-roller': 'Roll past the patch edges so the touch-up blends into the wall.',
  'nail-hole': 'A pea-size dab of filler, spread flat, then sand and paint.',
  grout: 'Scrub along the grout lines with a brush — gentle beats harsh chemicals.',
  picture: 'Screws into studs hold the most weight. The level bubble tells you it is straight.',
  wallpaper: 'Paste under the lifted corner, press flat, wipe the squeeze-out.',
  floorboard: 'The squeak is wood rubbing. A screw into the joist stops the movement.',
  window: 'Drops on cold glass mean indoor humidity is too high. Wipe dry, vent more.',
  latch: 'The latch bolt must line up with the hole in the frame plate to click shut.',
  'cabinet-hinge': 'Two hinge screws move the door up, down, left, and right.',
  lock: 'Dry graphite powder lubricates a lock. Oil collects grit and gums it up.',
  weatherstrip: 'A bending candle flame shows exactly where cold air sneaks in.',
  drawer: 'Clean the slides first — grit is why most drawers stick.',
  'toilet-seat': 'Two bolts at the back hold the seat. Snug them, do not crank them.',
  breaker: 'One switch flipped out of line is the tripped breaker. Repeated trips need an electrician.',
  'extension-cord': 'Temporary use only, out in the open — never under a rug.',
  'night-light': 'An LED with a light sensor turns itself off when the sun comes up.',
  toolkit: 'Ten basic tools handle most small jobs in this handbook.',
  calendar: 'A short check each season catches small problems while they are cheap.',
  'hvac-filter': 'The arrow on the filter frame points the way the air flows.',
  'dryer-vent': 'Lint in the vent blocks airflow and can catch fire. Clean it yearly.',
};

export default function TipVisual({
  visual, variant = 'diagram', className = '', decorative = false, title,
}: {
  visual: string;
  variant?: 'diagram' | 'thumb';
  className?: string;
  decorative?: boolean;
  title?: string;
}) {
  if (GUIDE_SLUGS.has(visual)) {
    return <GuideVisual slug={visual} variant={variant} className={className} decorative={decorative} />;
  }
  const Scene = TIP_SCENES[visual] ?? Toolkit;
  return (
    <svg
      viewBox="0 0 400 300"
      className={`guide-visual ${className}`}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : (TIP_CAPTIONS[visual] ?? title ?? 'Repair tip diagram')}
      aria-hidden={decorative || undefined}
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
    >
      <Scene labels={variant === 'diagram'} />
    </svg>
  );
}
