export function RogCapGraphic({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 130"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Crown volumetric lighting gradient */}
        <linearGradient id="capCrownGrad" x1="40" y1="20" x2="175" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#252d42" />
          <stop offset="35%" stopColor="#151a27" />
          <stop offset="75%" stopColor="#0d1019" />
          <stop offset="100%" stopColor="#080a10" />
        </linearGradient>

        {/* Visor top curvature gradient */}
        <linearGradient id="capVisorGrad" x1="100" y1="70" x2="210" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e2538" />
          <stop offset="40%" stopColor="#2c3652" />
          <stop offset="75%" stopColor="#181e2e" />
          <stop offset="100%" stopColor="#0b0e16" />
        </linearGradient>

        {/* Visor underside shadow */}
        <linearGradient id="capUndersideGrad" x1="110" y1="80" x2="200" y2="115" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#050609" />
          <stop offset="100%" stopColor="#0f131d" />
        </linearGradient>

        {/* Crown button metallic gradient */}
        <radialGradient id="capButtonGrad" cx="106" cy="24" r="7" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#54668c" />
          <stop offset="65%" stopColor="#1c2336" />
          <stop offset="100%" stopColor="#0b0d14" />
        </radialGradient>

        {/* ROG Emblem cyber glow */}
        <filter id="capEmblemGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#647FA8" floodOpacity="0.85" />
        </filter>
      </defs>

      {/* Visor Underside Shadow */}
      <path
        d="M 108 78 C 138 80, 178 87, 212 101 C 204 109, 154 112, 112 93 Z"
        fill="url(#capUndersideGrad)"
        opacity="0.95"
      />

      {/* Main Crown Dome */}
      <path
        d="M 32 92 C 26 60, 52 26, 106 24 C 150 22, 175 48, 179 84 C 156 86, 122 90, 32 92 Z"
        fill="url(#capCrownGrad)"
        stroke="#2c3752"
        strokeWidth="1.2"
      />

      {/* Crown Panel Seam Lines */}
      <path
        d="M 106 24 C 104 46, 100 72, 92 91"
        stroke="#2c3752"
        strokeWidth="1"
        strokeDasharray="2 2"
        opacity="0.65"
      />
      <path
        d="M 106 24 C 128 42, 148 64, 161 85"
        stroke="#2c3752"
        strokeWidth="1"
        strokeDasharray="2 2"
        opacity="0.55"
      />
      <path
        d="M 106 24 C 80 40, 56 60, 40 90"
        stroke="#2c3752"
        strokeWidth="1"
        strokeDasharray="2 2"
        opacity="0.45"
      />

      {/* Dynamic Forward Visor / Brim */}
      <path
        d="M 106 80 C 135 81, 172 88, 215 99 C 205 107, 156 111, 108 91 C 104 86, 104 83, 106 80 Z"
        fill="url(#capVisorGrad)"
        stroke="#3e4d73"
        strokeWidth="1.2"
      />

      {/* Visor Perimeter Highlight Stitching */}
      <path
        d="M 115 83 C 141 84, 172 91, 208 100"
        stroke="#647fa8"
        strokeWidth="0.9"
        strokeDasharray="3 1.5"
        opacity="0.8"
      />

      {/* Top Squatchee Button */}
      <ellipse cx="106" cy="24" rx="7" ry="4" fill="url(#capButtonGrad)" stroke="#3e4d73" strokeWidth="0.9" />

      {/* Crown Eyelet Air Vents */}
      <circle cx="70" cy="58" r="2" fill="#080a10" stroke="#2c3752" strokeWidth="0.9" />
      <circle cx="140" cy="56" r="2" fill="#080a10" stroke="#2c3752" strokeWidth="0.9" />

      {/* Republic of Gamers Emblem Badge on Front Crown */}
      <g filter="url(#capEmblemGlow)" transform="translate(114, 46) rotate(-6) scale(0.72)">
        {/* Aggressive ROG Slash & Fearless Eye Polygon */}
        <path
          d="M 0 16 L 20 0 L 25 5 L 9 21 Z"
          fill="#FFFFFF"
        />
        <path
          d="M 13 25 L 31 7 L 40 11 L 29 27 L 42 32 L 38 37 L 15 31 Z"
          fill="#E2E8F0"
        />
        <polygon
          points="27,16 34,13 36,18 29,20"
          fill="#7EA1D4"
        />
      </g>
    </svg>
  );
}
