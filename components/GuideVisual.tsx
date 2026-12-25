/**
 * Hand-built SVG diagrams for every guide — manual-style line
 * illustrations in the handbook palette. No photos, no external
 * images. Theme-aware through CSS variables (see .gv-* in
 * globals.css); the part being fixed is highlighted in orange and
 * key parts carry small mono labels with dashed leader lines.
 *
 * variant "diagram" = labeled, for guide pages / hero panels.
 * variant "thumb"   = same scene without labels, for index rows.
 */

export type GuideVisualVariant = 'diagram' | 'thumb';

const DESCRIPTIONS: Record<string, string> = {
  'fix-a-running-toilet':
    'Diagram of a toilet tank cutaway showing the fill valve, overflow tube, chain, flapper and water level.',
  'unclog-a-sink-drain':
    'Diagram of a sink and its P-trap drain pipe with the clog highlighted and a plunger beside it.',
  'unclog-a-toilet':
    'Diagram of a toilet bowl with a flange plunger sealed over the drain.',
  'replace-a-shower-head':
    'Diagram of a shower arm with thread tape wrapped on the threads and a new shower head spraying.',
  'patch-a-small-hole-in-drywall':
    'Diagram of a drywall hole covered by a mesh patch and joint compound, smoothed with a putty knife.',
  'recaulk-a-bathtub':
    'Diagram of a bathtub corner with a fresh caulk bead between tape lines where the tub meets the tile.',
  'fix-a-squeaky-door':
    'Diagram of a door and its hinge, with the hinge pin lifting out and a drop of lubricant.',
  'fix-a-loose-door-handle':
    'Exploded diagram of a door handle showing the lever, rosette, spindle and mounting screws.',
  'reset-a-gfci-outlet':
    'Diagram of a GFCI outlet face with TEST and RESET buttons and an indicator light.',
  'replace-a-smoke-alarm-battery':
    'Diagram of a round smoke alarm showing the test button, 9-volt battery compartment and expiry label.',
};

function Label({
  x,
  y,
  tx,
  ty,
  text,
  anchor = 'start',
}: {
  x: number;
  y: number;
  tx: number;
  ty: number;
  text: string;
  anchor?: 'start' | 'middle' | 'end';
}) {
  return (
    <g>
      <line x1={x} y1={y + 7} x2={tx} y2={ty} className="gv-leader" />
      <circle cx={tx} cy={ty} r="3.5" className="gv-dot" />
      <text x={x} y={y} textAnchor={anchor} className="gv-label">
        {text}
      </text>
    </g>
  );
}


/** Numbered callout badge matching the guide step numbers. */
function Badge({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="13" className="gv-badge" />
      <text x={x} y={y + 5} textAnchor="middle" className="gv-badge-text">{n}</text>
    </g>
  );
}

/** Bold action arrow: path plus a filled head at (hx,hy) rotated deg. */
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
      {ok ? (
        <path d={`M${x - 6} ${y} l4.5 4.5 L${x + 7} ${y - 5}`} className="gv-mark-line" />
      ) : (
        <path d={`M${x - 5} ${y - 5} L${x + 5} ${y + 5} M${x + 5} ${y - 5} L${x - 5} ${y + 5}`} className="gv-mark-line" />
      )}
    </g>
  );
}

function RunningToilet({ labels }: { labels: boolean }) {
  return (
    <g>
      {/* bowl + pedestal */}
      <path d="M118 222 h164 l-14 26 q-4 8 -16 8 h-44 l-6 34 h-34 l4 -42 q-34 -4 -54 -26 z" className="gv-body" />
      <ellipse cx="200" cy="222" rx="82" ry="10" className="gv-body" />
      {/* tank */}
      <rect x="112" y="46" width="176" height="152" rx="12" className="gv-body" />
      <rect x="100" y="30" width="200" height="20" rx="8" className="gv-body" />
      {/* water */}
      <path d="M124 108 h152 v78 h-152 z" className="gv-water" />
      <line x1="124" y1="108" x2="276" y2="108" className="gv-waterline" />
      {/* fill valve + float */}
      <rect x="140" y="62" width="14" height="118" rx="5" className="gv-part" />
      <rect x="132" y="86" width="30" height="34" rx="8" className="gv-part" />
      <line x1="147" y1="180" x2="147" y2="198" className="gv-line" />
      {/* overflow tube */}
      <rect x="234" y="70" width="16" height="112" rx="5" className="gv-part" />
      <line x1="234" y1="84" x2="250" y2="84" className="gv-line" />
      {/* refill tube */}
      <path d="M154 66 q44 -14 82 8" className="gv-line" />
      {/* flush handle + chain */}
      <rect x="112" y="66" width="30" height="10" rx="5" className="gv-accent-fill" />
      <path d="M142 76 q30 44 52 96" className="gv-chain" />
      {/* flapper (the fix) */}
      <ellipse cx="200" cy="188" rx="26" ry="9" className="gv-fix" />
      <rect x="188" y="190" width="24" height="10" className="gv-part" />
      {labels && (
        <>
          <Label x={18} y={76} tx={140} ty={100} text="Fill valve" />
          <Label x={18} y={112} tx={126} ty={108} text="Water level" />
          <Label x={382} y={76} tx={250} ty={92} text="Overflow" anchor="end" />
          <Label x={382} y={196} tx={226} ty={188} text="Flapper" anchor="end" />
          <Badge x={96} y={130} n={1} />
          <Badge x={168} y={128} n={2} />
          <Badge x={238} y={206} n={3} />
          <Action d="M186 158 q14 -18 30 -22" hx={218} hy={135} deg={-18} />
          <Mark x={206} y={214} ok />
          <Mark x={262} y={62} ok={false} />
        </>
      )}
    </g>
  );
}

function SinkDrain({ labels }: { labels: boolean }) {
  return (
    <g>
      {/* faucet */}
      <path d="M118 128 V74 q0 -22 24 -22 h34" className="gv-pipe" />
      <path d="M176 52 v16" className="gv-pipe" />
      <circle cx="118" cy="140" r="7" className="gv-part" />
      <path d="M100 96 h36" className="gv-line" />
      {/* counter + basin */}
      <line x1="34" y1="142" x2="292" y2="142" className="gv-line-strong" />
      <path d="M66 142 h196 l-24 52 q-4 10 -16 10 h-92 q-12 0 -16 -10 z" className="gv-body" />
      <path d="M84 156 h160 l-12 26 h-136 z" className="gv-water" />
      <ellipse cx="164" cy="204" rx="14" ry="5" className="gv-part" />
      {/* tailpiece + P-trap */}
      <path d="M164 208 v34" className="gv-pipe" />
      <path d="M164 242 q0 34 36 34 q34 0 34 -30 v-22" className="gv-pipe" />
      <path d="M234 224 h58" className="gv-pipe" />
      {/* clog in the trap (the fix) */}
      <circle cx="198" cy="268" r="13" className="gv-fix" />
      <circle cx="186" cy="260" r="8" className="gv-fix" />
      {/* plunger */}
      <line x1="338" y1="96" x2="322" y2="196" className="gv-handle" />
      <path d="M296 226 q4 -34 28 -34 q24 0 28 34 q-28 10 -56 0 z" className="gv-fix" />
      <line x1="292" y1="232" x2="356" y2="232" className="gv-line" />
      {labels && (
        <>
          <Label x={18} y={52} tx={150} ty={52} text="Faucet" />
          <Label x={382} y={150} tx={330} ty={200} text="Plunger" anchor="end" />
          <Label x={382} y={262} tx={212} ty={268} text="Clog here" anchor="end" />
          <Label x={60} y={286} tx={172} ty={262} text="P-trap" />
          <Badge x={300} y={104} n={1} />
          <Badge x={232} y={246} n={2} />
          <Action d="M330 120 v44" hx={330} hy={170} deg={90} />
          <Action d="M96 176 q30 14 58 10" hx={158} hy={186} deg={8} />
          <Mark x={214} y={288} ok={false} />
        </>
      )}
    </g>
  );
}

function UnclogToilet({ labels }: { labels: boolean }) {
  return (
    <g>
      {/* tank */}
      <rect x="52" y="44" width="86" height="118" rx="10" className="gv-body" />
      <rect x="44" y="30" width="102" height="18" rx="7" className="gv-body" />
      <rect x="66" y="62" width="24" height="9" rx="4.5" className="gv-accent-fill" />
      {/* bowl */}
      <path d="M96 162 h176 q26 0 24 22 q-2 30 -34 44 l-14 12 v50 h-58 l-8 -46 q-44 -6 -70 -34 q-16 -18 -16 -48 z" className="gv-body" />
      <ellipse cx="196" cy="166" rx="96" ry="12" className="gv-body" />
      <path d="M124 176 q72 16 144 0 q-6 26 -34 36 h-76 q-28 -10 -34 -36 z" className="gv-water" />
      {/* trapway */}
      <path d="M196 224 q-4 26 22 30 q22 3 20 -18" className="gv-chain" />
      {/* flange plunger sealed over drain (the fix) */}
      <line x1="268" y1="52" x2="214" y2="178" className="gv-handle" />
      <path d="M176 210 q2 -36 34 -38 q32 2 34 38 l-10 4 h-48 z" className="gv-fix" />
      <path d="M190 214 h40 l-4 16 h-32 z" className="gv-fix" />
      {/* motion arcs */}
      <path d="M150 150 q-14 22 -6 44" className="gv-motion" />
      <path d="M282 150 q14 22 6 44" className="gv-motion" />
      {labels && (
        <>
          <Label x={382} y={64} tx={262} ty={74} text="Plunger handle" anchor="end" />
          <Label x={382} y={196} tx={246} ty={204} text="Flange seal" anchor="end" />
          <Label x={330} y={268} tx={228} ty={246} text="Drain" />
          <Label x={18} y={206} tx={126} ty={188} text="Water" />
          <Badge x={252} y={96} n={1} />
          <Badge x={258} y={222} n={2} />
          <Action d="M238 118 l-16 34" hx={219} hy={158} deg={116} />
          <Action d="M286 196 v-34" hx={286} hy={156} deg={-90} />
          <Mark x={168} y={228} ok />
        </>
      )}
    </g>
  );
}

function ShowerHead({ labels }: { labels: boolean }) {
  return (
    <g>
      {/* tiled wall */}
      <line x1="70" y1="24" x2="70" y2="282" className="gv-line-strong" />
      {[70, 130, 190, 250].map((y) => (
        <line key={y} x1="24" y1={y} x2="70" y2={y} className="gv-line" />
      ))}
      <circle cx="70" cy="66" r="13" className="gv-part" />
      {/* shower arm */}
      <path d="M70 66 h150 q26 0 26 26 v18" className="gv-pipe" />
      {/* thread tape on the arm end (the fix) */}
      {[116, 126, 136].map((y) => (
        <line key={y} x1="232" y1={y} x2="260" y2={y} className="gv-tape" />
      ))}
      {/* old head ghost, unscrewed */}
      <g className="gv-ghost">
        <path d="M150 150 l34 -12 16 30 -40 14 z" />
        <path d="M160 182 l40 -14" />
      </g>
      {/* new head */}
      <path d="M228 142 h36 l18 34 q2 8 -8 8 h-56 q-10 0 -8 -8 z" className="gv-fix" />
      <line x1="212" y1="196" x2="280" y2="196" className="gv-line-strong" />
      {/* spray */}
      {[222, 238, 254, 270].map((x, i) => (
        <g key={x}>
          <line x1={x} y1="208" x2={x - 8 + i * 5} y2="244" className="gv-spray" />
          <circle cx={x - 10 + i * 6} cy="258" r="3.5" className="gv-drop" />
        </g>
      ))}
      {labels && (
        <>
          <Label x={120} y={40} tx={160} ty={64} text="Shower arm" />
          <Label x={382} y={128} tx={262} ty={128} text="Thread tape" anchor="end" />
          <Label x={382} y={186} tx={282} ty={176} text="New head" anchor="end" />
          <Label x={96} y={196} tx={150} ty={172} text="Old head" anchor="end" />
          <Badge x={286} y={112} n={1} />
          <Badge x={206} y={150} n={2} />
          <Action d="M300 150 a34 34 0 0 1 -20 30" hx={276} hy={184} deg={140} />
          <Mark x={138} y={216} ok={false} />
          <Mark x={292} y={214} ok />
        </>
      )}
    </g>
  );
}

function DrywallPatch({ labels }: { labels: boolean }) {
  return (
    <g>
      {/* wall panel + studs */}
      <rect x="56" y="36" width="288" height="228" rx="6" className="gv-body" />
      <line x1="120" y1="36" x2="120" y2="264" className="gv-stud" />
      <line x1="286" y1="36" x2="286" y2="264" className="gv-stud" />
      {/* hole */}
      <path d="M176 118 l26 -14 30 10 14 30 -12 34 -34 12 -30 -16 -8 -34 z" className="gv-hole" />
      {/* mesh patch over the hole (the fix) */}
      <rect x="150" y="92" width="112" height="112" rx="6" className="gv-mesh" />
      {[168, 186, 204, 222, 240].map((x) => (
        <line key={x} x1={x} y1="92" x2={x} y2="204" className="gv-meshline" />
      ))}
      {[110, 128, 146, 164, 182].map((y) => (
        <line key={y} x1="150" y1={y} x2="262" y2={y} className="gv-meshline" />
      ))}
      {/* compound feathered edge */}
      <path d="M132 226 q74 22 148 0" className="gv-compound" />
      <path d="M142 240 q64 16 128 0" className="gv-compound" />
      {/* putty knife */}
      <g transform="rotate(38 316 96)">
        <rect x="288" y="84" width="58" height="30" rx="4" className="gv-part" />
        <rect x="344" y="92" width="34" height="14" rx="7" className="gv-handle-fill" />
      </g>
      {labels && (
        <>
          <Label x={18} y={84} tx={152} ty={104} text="Mesh patch" />
          <Label x={382} y={64} tx={330} ty={86} text="Putty knife" anchor="end" />
          <Label x={382} y={150} tx={232} ty={140} text="Hole" anchor="end" />
          <Label x={330} y={252} tx={262} ty={232} text="Compound" />
          <Badge x={140} y={84} n={1} />
          <Badge x={272} y={214} n={2} />
          <Action d="M292 150 q-34 26 -72 30" hx={214} hy={181} deg={176} />
          <Mark x={206} y={262} ok />
        </>
      )}
    </g>
  );
}

function RecaulkTub({ labels }: { labels: boolean }) {
  return (
    <g>
      {/* tile wall */}
      <rect x="36" y="30" width="150" height="150" className="gv-tile" />
      {[80, 130].map((y) => (
        <line key={y} x1="36" y1={y} x2="186" y2={y} className="gv-line" />
      ))}
      {[86, 136].map((x) => (
        <line key={x} x1={x} y1="30" x2={x} y2="180" className="gv-line" />
      ))}
      {/* tub cross-section */}
      <path d="M36 196 h150 q10 44 62 52 h116 v34 H36 z" className="gv-body" />
      <path d="M186 196 q8 36 54 44 h124" className="gv-line" />
      {/* tape lines */}
      <path d="M160 180 h26" className="gv-tape" />
      <path d="M186 222 q4 14 18 20" className="gv-tape" />
      {/* fresh caulk bead in the corner (the fix) */}
      <path d="M178 182 q16 2 18 18 q1 12 14 18" className="gv-bead" />
      {/* smoothing tool */}
      <path d="M214 150 l34 34 q6 8 -2 14 l-10 6 q-8 4 -14 -4 l-30 -42 q-4 -8 6 -12 z" className="gv-part" />
      <line x1="248" y1="150" x2="292" y2="106" className="gv-handle" />
      {/* caulk tube */}
      <g transform="rotate(-32 330 220)">
        <rect x="306" y="196" width="48" height="86" rx="8" className="gv-part" />
        <path d="M318 196 l12 -26 12 26 z" className="gv-part" />
        <rect x="306" y="222" width="48" height="22" className="gv-accent-fill" />
      </g>
      {labels && (
        <>
          <Label x={60} y={58} tx={96} ty={70} text="Tile" />
          <Label x={382} y={96} tx={288} ty={110} text="Smoothing tool" anchor="end" />
          <Label x={250} y={168} tx={196} ty={190} text="New caulk bead" />
          <Label x={382} y={286} tx={336} ty={262} text="Caulk tube" anchor="end" />
          <Badge x={222} y={132} n={1} />
          <circle cx="196" cy="200" r="34" className="gv-zoom" />
          <path d="M182 186 q14 2 16 14 q1 10 12 14" className="gv-bead" />
          <Action d="M238 176 q-12 18 -26 26" hx={208} hy={205} deg={132} />
          <Mark x={238} y={238} ok />
          <Mark x={96} y={196} ok={false} />
        </>
      )}
    </g>
  );
}

function SqueakyDoor({ labels }: { labels: boolean }) {
  return (
    <g>
      {/* frame + door */}
      <rect x="84" y="26" width="168" height="252" rx="4" className="gv-body" />
      <rect x="104" y="48" width="128" height="88" rx="4" className="gv-panel-inset" />
      <rect x="104" y="158" width="128" height="96" rx="4" className="gv-panel-inset" />
      <circle cx="112" cy="156" r="8" className="gv-part" />
      {/* hinges on the right edge */}
      {[64, 148, 232].map((y) => (
        <g key={y}>
          <rect x="246" y={y} width="16" height="34" rx="4" className="gv-part" />
          <line x1="254" y1={y} x2="254" y2={y + 34} className="gv-line" />
        </g>
      ))}
      {/* hinge close-up inset */}
      <circle cx="322" cy="150" r="58" className="gv-inset" />
      <rect x="298" y="118" width="20" height="64" rx="5" className="gv-part" />
      <rect x="326" y="118" width="20" height="64" rx="5" className="gv-part" />
      {/* pin lifting out (the fix) */}
      <rect x="317" y="66" width="10" height="58" rx="5" className="gv-fix" />
      <circle cx="322" cy="62" r="9" className="gv-fix" />
      <path d="M322 44 v-16 M314 36 l8 -10 8 10" className="gv-arrow" />
      {/* lubricant drop */}
      <path d="M322 196 q12 16 0 24 q-12 -8 0 -24 z" className="gv-drop-fill" />
      {labels && (
        <>
          <Label x={382} y={40} tx={334} ty={54} text="Hinge pin" anchor="end" />
          <Label x={382} y={238} tx={330} ty={216} text="Lubricant" anchor="end" />
          <Label x={18} y={150} tx={96} ty={150} text="Door" />
          <Label x={18} y={262} tx={250} ty={248} text="Hinges" />
          <Badge x={286} y={96} n={1} />
          <Badge x={286} y={206} n={2} />
          <Mark x={356} y={150} ok />
        </>
      )}
    </g>
  );
}

function LooseHandle({ labels }: { labels: boolean }) {
  return (
    <g>
      {/* exploded center line */}
      <line x1="30" y1="150" x2="376" y2="150" className="gv-chain" />
      {/* lever */}
      <path d="M52 150 h64 q14 0 14 12 q0 10 -12 10 h-52 q-14 0 -14 -11 z" className="gv-fix" />
      <circle cx="128" cy="150" r="17" className="gv-part" />
      {/* rosette */}
      <circle cx="196" cy="150" r="34" className="gv-body" />
      <circle cx="196" cy="150" r="13" className="gv-part" />
      {/* spindle */}
      <rect x="238" y="143" width="52" height="14" rx="3" className="gv-part" />
      <line x1="252" y1="143" x2="252" y2="157" className="gv-line" />
      <line x1="268" y1="143" x2="268" y2="157" className="gv-line" />
      {/* screws */}
      {[
        [196, 84],
        [196, 216],
      ].map(([x, y]) => (
        <g key={y}>
          <circle cx={x} cy={y} r="10" className="gv-part" />
          <path d={`M${x - 6} ${y} h12 M${x} ${y - 6} v12`} className="gv-line" />
        </g>
      ))}
      {/* door slab + latch */}
      <rect x="306" y="52" width="52" height="196" rx="5" className="gv-body" />
      <rect x="306" y="136" width="30" height="28" className="gv-part" />
      <path d="M336 140 l18 10 -18 10 z" className="gv-part" />
      {labels && (
        <>
          <Label x={52} y={104} tx={84} ty={146} text="Lever" />
          <Label x={196} y={52} tx={196} ty={74} text="Screws" anchor="middle" />
          <Label x={196} y={262} tx={196} ty={186} text="Rosette" anchor="middle" />
          <Label x={264} y={110} tx={264} ty={141} text="Spindle" anchor="middle" />
          <Label x={382} y={40} tx={340} ty={70} text="Door" anchor="end" />
          <Badge x={160} y={108} n={1} />
          <Badge x={232} y={84} n={2} />
          <Action d="M222 66 a26 26 0 0 1 18 14" hx={242} hy={84} deg={64} />
          <Action d="M286 150 h-30" hx={250} hy={150} deg={180} />
          <Mark x={92} y={196} ok />
        </>
      )}
    </g>
  );
}

function GfciOutlet({ labels }: { labels: boolean }) {
  return (
    <g>
      {/* wall plate */}
      <rect x="128" y="34" width="144" height="232" rx="16" className="gv-body" />
      <circle cx="200" cy="52" r="5" className="gv-part" />
      <circle cx="200" cy="248" r="5" className="gv-part" />
      {/* top receptacle */}
      <rect x="158" y="66" width="84" height="62" rx="12" className="gv-part" />
      <line x1="184" y1="86" x2="184" y2="104" className="gv-slot" />
      <line x1="216" y1="86" x2="216" y2="104" className="gv-slot" />
      <path d="M192 116 q8 -8 16 0" className="gv-line" />
      {/* TEST / RESET buttons (the fix) */}
      <rect x="160" y="138" width="38" height="24" rx="5" className="gv-button-dark" />
      <rect x="202" y="138" width="38" height="24" rx="5" className="gv-fix" />
      <text x="179" y="154" textAnchor="middle" className="gv-button-label light">TEST</text>
      <text x="221" y="154" textAnchor="middle" className="gv-button-label">RESET</text>
      {/* indicator light */}
      <circle cx="200" cy="176" r="6" className="gv-light" />
      {/* bottom receptacle */}
      <rect x="158" y="190" width="84" height="62" rx="12" className="gv-part" />
      <line x1="184" y1="210" x2="184" y2="228" className="gv-slot" />
      <line x1="216" y1="210" x2="216" y2="228" className="gv-slot" />
      <path d="M192 240 q8 -8 16 0" className="gv-line" />
      {/* plug + cord */}
      <path d="M292 214 h34 q12 0 12 12 v14 q0 12 -12 12 h-34 z" className="gv-part" />
      <line x1="292" y1="224" x2="272" y2="224" className="gv-line-strong" />
      <line x1="292" y1="242" x2="272" y2="242" className="gv-line-strong" />
      <path d="M338 240 q30 10 24 42" className="gv-pipe" />
      {labels && (
        <>
          <Label x={392} y={128} tx={244} ty={146} text="RESET" anchor="end" />
          <Label x={8} y={128} tx={156} ty={146} text="TEST" />
          <Label x={8} y={196} tx={192} ty={180} text="Light" />
          <Label x={382} y={206} tx={330} ty={222} text="Plug" anchor="end" />
          <Badge x={104} y={104} n={1} />
          <Badge x={296} y={104} n={2} />
          <circle cx="200" cy="150" r="46" className="gv-zoom" style={{ fill: "none" }} />
          <Action d="M300 150 h-44" hx={250} hy={150} deg={180} />
          <Mark x={228} y={196} ok />
        </>
      )}
    </g>
  );
}

function SmokeAlarm({ labels }: { labels: boolean }) {
  return (
    <g>
      {/* alarm body */}
      <circle cx="186" cy="150" r="112" className="gv-body" />
      <circle cx="186" cy="150" r="90" className="gv-ring" />
      {/* vent arcs */}
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <path
          key={deg}
          d="M186 66 a84 84 0 0 1 42 12"
          className="gv-vent"
          transform={`rotate(${deg} 186 150)`}
        />
      ))}
      {/* center test button */}
      <circle cx="186" cy="128" r="26" className="gv-part" />
      <circle cx="186" cy="128" r="10" className="gv-fix" />
      {/* indicator LED */}
      <circle cx="238" cy="104" r="6" className="gv-light" />
      {/* battery compartment + 9V battery (the fix) */}
      <rect x="132" y="176" width="108" height="58" rx="8" className="gv-part" />
      <rect x="156" y="186" width="60" height="38" rx="5" className="gv-fix" />
      <circle cx="174" cy="186" r="6" className="gv-part" />
      <rect x="194" y="180" width="12" height="10" className="gv-part" />
      <text x="186" y="211" textAnchor="middle" className="gv-button-label">9V</text>
      {/* expiry label */}
      <rect x="300" y="196" width="82" height="44" rx="5" className="gv-part" />
      <text x="341" y="214" textAnchor="middle" className="gv-mini-label">REPLACE BY</text>
      <text x="341" y="231" textAnchor="middle" className="gv-mini-label strong">10 YEARS</text>
      {labels && (
        <>
          <Label x={60} y={52} tx={168} ty={112} text="Test button" />
          <Label x={382} y={96} tx={244} ty={104} text="LED" anchor="end" />
          <Label x={52} y={268} tx={150} ty={220} text="9V battery" />
          <Label x={382} y={172} tx={356} ty={196} text="Expiry date" anchor="end" />
          <Badge x={116} y={96} n={1} />
          <Badge x={252} y={238} n={2} />
          <Action d="M186 252 v22" hx={186} hy={280} deg={90} />
          <Mark x={286} y={104} ok />
        </>
      )}
    </g>
  );
}


/** One-line plain caption: what the picture shows, what to look at first. */
export const GUIDE_CAPTIONS: Record<string, string> = {
  'fix-a-running-toilet': 'Inside the tank: check the orange flapper seal first — that is where most running toilets leak.',
  'unclog-a-sink-drain': 'The curved P-trap under the sink is where clogs hide. Plunge first, open the trap last.',
  'unclog-a-toilet': 'Push the flange plunger down over the drain so it seals, then push and pull.',
  'replace-a-shower-head': 'Wrap thread tape on the arm, then hand-tighten the new head — no wrench force.',
  'patch-a-small-hole-in-drywall': 'Mesh patch over the hole, compound spread wide and thin over it.',
  'recaulk-a-bathtub': 'One smooth new bead in the corner where tub meets tile — zoom shows the seal.',
  'fix-a-squeaky-door': 'Lift the hinge pin up a little, add lubricant, tap it back down.',
  'fix-a-loose-door-handle': 'The handle comes apart in this order — the two screws are what you tighten.',
  'reset-a-gfci-outlet': 'Press RESET (orange) to restore power. TEST is only for checking it works.',
  'replace-a-smoke-alarm-battery': 'New 9V battery in the compartment, then press the test button and listen.',
};

const SCENES: Record<string, (props: { labels: boolean }) => React.ReactNode> = {
  'fix-a-running-toilet': RunningToilet,
  'unclog-a-sink-drain': SinkDrain,
  'unclog-a-toilet': UnclogToilet,
  'replace-a-shower-head': ShowerHead,
  'patch-a-small-hole-in-drywall': DrywallPatch,
  'recaulk-a-bathtub': RecaulkTub,
  'fix-a-squeaky-door': SqueakyDoor,
  'fix-a-loose-door-handle': LooseHandle,
  'reset-a-gfci-outlet': GfciOutlet,
  'replace-a-smoke-alarm-battery': SmokeAlarm,
};

export default function GuideVisual({
  slug,
  variant = 'diagram',
  className = '',
  decorative = false,
}: {
  slug: string;
  variant?: GuideVisualVariant;
  className?: string;
  decorative?: boolean;
}) {
  const Scene = SCENES[slug] ?? RunningToilet;
  const labels = variant === 'diagram';
  return (
    <svg
      viewBox="0 0 400 300"
      className={`guide-visual ${className}`}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : DESCRIPTIONS[slug]}
      aria-hidden={decorative || undefined}
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
    >
      <Scene labels={labels} />
    </svg>
  );
}
