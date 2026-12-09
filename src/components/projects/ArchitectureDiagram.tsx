import type { ArchitectureNode } from '@/config/projects';

export default function ArchitectureDiagram({
  nodes,
  title,
}: {
  nodes: ArchitectureNode[];
  title: string;
}) {
  if (nodes.length === 0) return null;

  const cols = Math.min(4, nodes.length);
  const rows = Math.ceil(nodes.length / cols);
  const boxWidth = 186;
  const boxHeight = 62;
  const gapX = 28;
  const gapY = 34;
  const paddingX = 16;
  const paddingY = 18;
  const svgWidth = paddingX * 2 + cols * boxWidth + (cols - 1) * gapX;
  const svgHeight = paddingY * 2 + rows * boxHeight + (rows - 1) * gapY;

  return (
    <div className="card-surface overflow-x-auto rounded-xl p-4 sm:p-6">
      <svg
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        className="h-auto w-full min-w-[540px]"
        role="img"
        aria-label={`${title} architecture diagram`}
      >
        <defs>
          <marker
            id="arch-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--accent)" />
          </marker>
        </defs>

        {nodes.map((node, index) => {
          const row = Math.floor(index / cols);
          const col = index % cols;
          const x = paddingX + col * (boxWidth + gapX);
          const y = paddingY + row * (boxHeight + gapY);
          const isAccent = node.type === 'service' || node.type === 'process';
          const shortLabel =
            node.label.length > 24 ? `${node.label.slice(0, 23)}…` : node.label;

          const hasNextInRow = index < nodes.length - 1 && col < cols - 1;
          const wrapsToNextRow = index < nodes.length - 1 && col === cols - 1;

          return (
            <g key={`${node.label}-${index}`}>
              <rect
                x={x}
                y={y}
                width={boxWidth}
                height={boxHeight}
                rx={8}
                fill="var(--surface-elevated)"
                stroke={isAccent ? 'var(--accent)' : 'var(--border-strong)'}
                strokeWidth={isAccent ? 1.5 : 1}
              />
              <text
                x={x + 12}
                y={y + 22}
                fill={isAccent ? 'var(--accent-text)' : 'var(--fg-muted)'}
                fontSize="11"
                fontFamily="var(--font-mono)"
              >
                {`${index + 1}. ${node.type.toUpperCase()}`}
              </text>
              <text
                x={x + 12}
                y={y + 43}
                fill="var(--fg)"
                fontSize="12"
                fontWeight="600"
                fontFamily="var(--font-sans)"
              >
                {shortLabel}
              </text>

              {hasNextInRow && (
                <line
                  x1={x + boxWidth + 3}
                  y1={y + boxHeight / 2}
                  x2={x + boxWidth + gapX - 5}
                  y2={y + boxHeight / 2}
                  stroke="var(--border-strong)"
                  strokeWidth="1.5"
                  markerEnd="url(#arch-arrow)"
                />
              )}

              {wrapsToNextRow && (
                <path
                  d={`M ${x + boxWidth / 2} ${y + boxHeight + 3} L ${x + boxWidth / 2} ${y + boxHeight + gapY / 2} L ${paddingX + boxWidth / 2} ${y + boxHeight + gapY / 2} L ${paddingX + boxWidth / 2} ${y + boxHeight + gapY - 5}`}
                  fill="none"
                  stroke="var(--border-strong)"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                  markerEnd="url(#arch-arrow)"
                />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
