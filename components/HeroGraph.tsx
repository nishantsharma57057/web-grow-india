const curve = "M-10 464 C115 464 138 392 240 414 S365 453 463 389 S574 289 657 322 S790 363 896 264 S1010 186 1090 203 S1270 172 1450 30";

export default function HeroGraph() {
  return (
    <svg className="hero-graph" aria-hidden="true" focusable="false"
      viewBox="0 0 1440 520" preserveAspectRatio="none">
      <defs>
        <linearGradient id="hero-shade" x2="0" y2="1">
          <stop stopColor="#987cff" stopOpacity=".26" />
          <stop offset="1" stopColor="#7954ff" stopOpacity=".025" />
        </linearGradient>
        <pattern id="hero-grid" width="80" height="65" patternUnits="userSpaceOnUse">
          <path d="M80 0H0V65" fill="none" stroke="#c3acff" strokeOpacity=".12" />
        </pattern>
      </defs>
      <rect width="1440" height="520" fill="url(#hero-grid)" />
      <path d={curve + " V520 H-10Z"} fill="url(#hero-shade)" />
      <path d={curve} fill="none" stroke="#b9a7ff" strokeOpacity=".34" strokeWidth="2" />
      <path className="hero-trace" d={curve} pathLength="1" fill="none" stroke="#e2d9ff"
        strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
