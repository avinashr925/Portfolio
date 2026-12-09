export default function HeroSchematic() {
  return (
    <div
      className="card-surface rounded-xl p-5 sm:p-6"
      aria-label="System architecture overview across portfolio projects"
    >
      <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
        <span className="font-mono text-xs uppercase tracking-wider text-muted">
          Core Systems Map
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-accent-text">
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          Verified Stack
        </span>
      </div>

      <svg
        viewBox="0 0 472 250"
        className="h-auto w-full"
        role="img"
        aria-label="Architecture flow from client applications through REST and Socket.IO APIs to MongoDB, Redis, TF-IDF matching, and C toolchain"
      >
        <defs>
          <marker
            id="hero-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--border-strong)" />
          </marker>
        </defs>

        {/* Connector lines */}
        <g stroke="var(--border-strong)" strokeWidth="1.25" fill="none" strokeDasharray="4 3">
          <path d="M 134 65 L 186 65" markerEnd="url(#hero-arrow)" />
          <path d="M 134 65 L 160 65 L 160 130 L 186 130" markerEnd="url(#hero-arrow)" />
          <path d="M 326 65 L 354 65" markerEnd="url(#hero-arrow)" />
          <path d="M 326 130 L 354 130" markerEnd="url(#hero-arrow)" />
          <path d="M 134 198 L 186 198" markerEnd="url(#hero-arrow)" />
          <path d="M 326 198 L 354 198" markerEnd="url(#hero-arrow)" />
        </g>

        {/* Row 1: StaySmart */}
        <g>
          <rect x="10" y="42" width="124" height="46" rx="8" fill="var(--surface-elevated)" stroke="var(--border-strong)" />
          <text x="22" y="61" fill="var(--fg-muted)" fontSize="11" fontFamily="var(--font-mono)">CLIENT</text>
          <text x="22" y="77" fill="var(--fg)" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">Next.js + React</text>

          <rect x="188" y="42" width="138" height="46" rx="8" fill="var(--surface-elevated)" stroke="var(--accent)" />
          <text x="200" y="61" fill="var(--accent-text)" fontSize="11" fontFamily="var(--font-mono)">API + WS</text>
          <text x="200" y="77" fill="var(--fg)" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">Express · Socket.IO</text>

          <rect x="356" y="42" width="106" height="46" rx="8" fill="var(--surface-elevated)" stroke="var(--border-strong)" />
          <text x="368" y="61" fill="var(--fg-muted)" fontSize="11" fontFamily="var(--font-mono)">STORE</text>
          <text x="368" y="77" fill="var(--fg)" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">MongoDB</text>
        </g>

        {/* Row 2: AI Career Copilot */}
        <g>
          <rect x="188" y="107" width="138" height="46" rx="8" fill="var(--surface-elevated)" stroke="var(--border-strong)" />
          <text x="200" y="126" fill="var(--accent-text)" fontSize="11" fontFamily="var(--font-mono)">RETRIEVAL</text>
          <text x="200" y="142" fill="var(--fg)" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">TF-IDF + Cosine</text>

          <rect x="356" y="107" width="106" height="46" rx="8" fill="var(--surface-elevated)" stroke="var(--border-strong)" />
          <text x="368" y="126" fill="var(--fg-muted)" fontSize="11" fontFamily="var(--font-mono)">CACHE</text>
          <text x="368" y="142" fill="var(--fg)" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">Redis · 41 Tests</text>
        </g>

        {/* Row 3: Simplex */}
        <g>
          <rect x="10" y="175" width="124" height="46" rx="8" fill="var(--surface-elevated)" stroke="var(--border-strong)" />
          <text x="22" y="194" fill="var(--fg-muted)" fontSize="11" fontFamily="var(--font-mono)">SOURCE</text>
          <text x="22" y="210" fill="var(--fg)" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">SIMPLEX .asm</text>

          <rect x="188" y="175" width="138" height="46" rx="8" fill="var(--surface-elevated)" stroke="var(--border-strong)" />
          <text x="200" y="194" fill="var(--accent-text)" fontSize="11" fontFamily="var(--font-mono)">2-PASS C</text>
          <text x="200" y="210" fill="var(--fg)" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">Assembler</text>

          <rect x="356" y="175" width="106" height="46" rx="8" fill="var(--surface-elevated)" stroke="var(--border-strong)" />
          <text x="368" y="194" fill="var(--fg-muted)" fontSize="11" fontFamily="var(--font-mono)">VM</text>
          <text x="368" y="210" fill="var(--fg)" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">64K Emulator</text>
        </g>
      </svg>
    </div>
  );
}
