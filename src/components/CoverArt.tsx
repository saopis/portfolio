export function CoverArt() {
  return (
    <div className="cover-art" aria-hidden="true">
      <svg
        className="cover-art-layer cover-art-mesh"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="cover-line-a" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5eb8c4" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#2f8f9d" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id="cover-line-b" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#7ec9d2" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#5eb8c4" stopOpacity="0" />
          </linearGradient>
          <filter id="cover-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          className="cover-flow cover-flow-1"
          d="M-40 420 C 180 260, 320 520, 520 380 S 880 180, 1100 320 S 1380 480, 1520 260"
          fill="none"
          stroke="url(#cover-line-a)"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          className="cover-flow cover-flow-2"
          d="M80 720 C 280 580, 420 760, 620 640 S 920 500, 1120 620 S 1320 780, 1480 600"
          fill="none"
          stroke="url(#cover-line-b)"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          className="cover-flow cover-flow-3"
          d="M200 -20 C 360 120, 280 280, 440 400 S 700 520, 900 420 S 1180 260, 1340 380"
          fill="none"
          stroke="rgba(126, 201, 210, 0.35)"
          strokeWidth="0.9"
          strokeDasharray="6 14"
          strokeLinecap="round"
        />
        <circle cx="1080" cy="240" r="120" fill="none" stroke="rgba(94, 184, 196, 0.22)" strokeWidth="1" />
        <circle cx="1080" cy="240" r="168" fill="none" stroke="rgba(94, 184, 196, 0.12)" strokeWidth="0.75" strokeDasharray="4 10" />
        <circle cx="1180" cy="520" r="56" fill="none" stroke="rgba(126, 201, 210, 0.28)" strokeWidth="1" />
        <g className="cover-node" filter="url(#cover-glow)">
          <circle cx="520" cy="380" r="4" fill="#5eb8c4" />
          <circle cx="1100" cy="320" r="3" fill="#7ec9d2" />
          <circle cx="900" cy="420" r="3.5" fill="#5eb8c4" opacity="0.8" />
        </g>
        <g className="cover-crosses" stroke="rgba(126, 201, 210, 0.45)" strokeWidth="1.2" strokeLinecap="round">
          <path d="M1240 160 v16 M1232 168 h16" />
          <path d="M340 140 v12 M334 146 h12" opacity="0.6" />
          <path d="M760 680 v14 M753 687 h14" opacity="0.5" />
        </g>
      </svg>

      <svg
        className="cover-art-layer cover-art-portrait-accent"
        viewBox="0 0 400 520"
        preserveAspectRatio="xMidYMid meet"
        xmlns="http://www.w3.org/2000/svg"
      >
        <ellipse
          className="portrait-orbit portrait-orbit-1"
          cx="200"
          cy="260"
          rx="175"
          ry="230"
          fill="none"
          stroke="rgba(94, 184, 196, 0.35)"
          strokeWidth="1"
        />
        <ellipse
          className="portrait-orbit portrait-orbit-2"
          cx="200"
          cy="260"
          rx="195"
          ry="250"
          fill="none"
          stroke="rgba(126, 201, 210, 0.2)"
          strokeWidth="0.75"
          strokeDasharray="8 12"
        />
        <path
          d="M48 120 Q 200 40, 352 95 M52 400 Q 200 470, 348 405"
          fill="none"
          stroke="url(#cover-line-b)"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.65"
        />
      </svg>
    </div>
  )
}