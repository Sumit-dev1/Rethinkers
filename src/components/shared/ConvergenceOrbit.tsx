import { ALL_CONVERGENCE_NODES, ECOSYSTEM_TOTALS } from '../../data/clusters';

interface ConvergenceOrbitProps {
  selectedId: string;
  onSelectNode: (nodeId: string) => void;
}

interface NodeBox {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  cx: number;
}

const PILLAR_BOXES: NodeBox[] = [
  { id: 'astute', x: 12, y: 20, w: 136, h: 46, cx: 80 },
  { id: 'rethinkers', x: 162, y: 20, w: 136, h: 46, cx: 230 },
  { id: 'niraga', x: 312, y: 20, w: 136, h: 46, cx: 380 },
];

const NETWORK_BOXES: NodeBox[] = [
  { id: 'founders', x: 12, y: 240, w: 136, h: 46, cx: 80 },
  { id: 'investors', x: 162, y: 240, w: 136, h: 46, cx: 230 },
  { id: 'family-offices', x: 312, y: 240, w: 136, h: 46, cx: 380 },
  { id: 'operators', x: 12, y: 310, w: 136, h: 46, cx: 80 },
  { id: 'corporates', x: 162, y: 310, w: 136, h: 46, cx: 230 },
  { id: 'ai-tech', x: 312, y: 310, w: 136, h: 46, cx: 380 },
];

const PILLAR_PATHS: Record<string, string> = {
  astute: 'M 80 66 C 80 96, 206 90, 218 117',
  rethinkers: 'M 230 66 L 230 115',
  niraga: 'M 380 66 C 380 96, 254 90, 242 117',
};

const NETWORK_PATHS: Record<string, string> = {
  founders: 'M 218 183 C 172 204, 80 200, 80 240',
  investors: 'M 230 185 L 230 240',
  'family-offices': 'M 242 183 C 288 204, 380 200, 380 240',
  operators: 'M 216 182 C 175 198, 154 205, 154 234 L 154 292 C 154 301, 80 296, 80 310',
  corporates: 'M 225 185 C 185 202, 159 208, 159 234 L 159 292 C 159 302, 230 295, 230 310',
  'ai-tech': 'M 240 183 C 282 198, 305 205, 305 234 L 305 292 C 305 301, 380 296, 380 310',
};

const v = (name: string) => `rgb(var(--${name}))`;

/**
 * Pillar-to-network diagram. Colours come from the CSS token variables.
 * Text sizes are chosen so labels stay ≥ 12px at the widths where the diagram is shown (xl+).
 */
export function ConvergenceOrbit({ selectedId, onSelectNode }: ConvergenceOrbitProps) {
  const active = ALL_CONVERGENCE_NODES[selectedId] ?? ALL_CONVERGENCE_NODES.rethinkers;
  const litIds = new Set([active.id, ...active.connectedIds]);

  const renderNode = (box: NodeBox) => {
    const meta = ALL_CONVERGENCE_NODES[box.id];
    const isSelected = active.id === box.id;
    const isConnected = active.connectedIds.includes(box.id);

    const fill = isSelected ? v('ink') : isConnected ? v('sand') : v('card');
    const stroke = isSelected || isConnected ? v('accent') : v('line-strong');
    const titleColor = isSelected ? v('onink') : v('fg');
    const subColor = isSelected ? v('gold') : v('fg-mute');

    return (
      <g
        key={box.id}
        className="cursor-pointer"
        onClick={() => onSelectNode(box.id)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelectNode(box.id);
          }
        }}
        tabIndex={0}
        role="button"
        aria-pressed={isSelected}
        aria-label={`${meta.label} — ${meta.badge}`}
      >
        <rect
          x={box.x}
          y={box.y}
          width={box.w}
          height={box.h}
          rx={8}
          style={{ fill, stroke, strokeWidth: isSelected ? 2 : 1.25, transition: 'fill 150ms, stroke 150ms' }}
        />
        <text
          x={box.cx}
          y={box.y + 20}
          textAnchor="middle"
          style={{ fill: titleColor, fontFamily: '"Plus Jakarta Sans", sans-serif', fontSize: 12.5, fontWeight: 700 }}
        >
          {meta.shortLabel}
        </text>
        <text
          x={box.cx}
          y={box.y + 36}
          textAnchor="middle"
          style={{
            fill: subColor,
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontSize: 8.6,
            fontWeight: 600,
            letterSpacing: 0.3,
          }}
        >
          {meta.subLabel}
        </text>
      </g>
    );
  };

  const renderPath = (id: string, d: string, pillar: boolean) => {
    const isLit = litIds.has(id);
    const isSel = active.id === id;
    return (
      <path
        key={id}
        d={d}
        fill="none"
        style={{
          stroke: isLit ? v('accent') : v('line-strong'),
          strokeWidth: isSel ? 2.6 : isLit ? (pillar ? 2 : 1.9) : 1.2,
          transition: 'stroke 150ms',
        }}
      />
    );
  };

  const caption = { fill: v('accent'), fontFamily: '"Plus Jakarta Sans", sans-serif', fontSize: 9, fontWeight: 700, letterSpacing: 1.2 };

  return (
    <div className="card p-5 sm:p-6">
      <svg
        viewBox="0 0 460 378"
        className="block h-auto w-full select-none"
        role="group"
        aria-label="Diagram of 3 group pillars connecting to 6 ecosystem networks. Select a node to inspect it."
      >
        <text x="14" y="12" style={caption}>
          3 GROUP PILLARS
        </text>

        {Object.entries(PILLAR_PATHS).map(([id, d]) => renderPath(id, d, true))}
        {Object.entries(NETWORK_PATHS).map(([id, d]) => renderPath(id, d, false))}

        <g aria-hidden="true">
          <circle cx="230" cy="150" r="41" fill="none" style={{ stroke: v('line-strong') }} strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="230" cy="150" r="34" style={{ fill: v('paper'), stroke: v('accent') }} strokeWidth="1.6" />
          <text
            x="230"
            y="154"
            textAnchor="middle"
            style={{ fill: v('fg'), fontFamily: 'Fraunces, Georgia, serif', fontSize: 11.5, fontWeight: 600 }}
          >
            Rethinkers
          </text>
        </g>

        {PILLAR_BOXES.map(renderNode)}
        {NETWORK_BOXES.map(renderNode)}

        <text x="14" y="372" style={caption}>
          6 ECOSYSTEM NETWORKS · {ECOSYSTEM_TOTALS.coreClusterNodes} CORE NODES
        </text>
      </svg>
    </div>
  );
}
