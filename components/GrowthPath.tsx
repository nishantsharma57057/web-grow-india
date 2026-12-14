"use client";

import { useEffect, useRef, useState } from "react";

export default function GrowthPath() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.3 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={visible ? "path-chart drawing" : "path-chart"}>
      <svg viewBox="0 0 440 226" role="img" aria-label="Illustrative customer journey from discovery to a sale">
        <defs>
          <linearGradient id="area" x2="0" y2="1">
            <stop stopColor="#a896ff" stopOpacity=".46" />
            <stop offset="1" stopColor="#a896ff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M20 45H420M20 96H420M20 147H420M20 198H420" stroke="#ffffff29" strokeDasharray="4 5" />
        <path fill="url(#area)" d="M36 180C110 180 105 141 155 141S218 92 277 92S344 28 400 28V205H36Z" />
        <path className="trend" d="M36 180C110 180 105 141 155 141S218 92 277 92S344 28 400 28" pathLength="1" stroke="#b8a8ff" strokeWidth="4" fill="none" />
        {[[36,180],[155,141],[277,92],[400,28]].map(([x,y],i) => (
          <g key={x}>
            <circle cx={x} cy={y} r="7" stroke="#241c41" strokeWidth="3" fill={i===3 ? "#99f1bd" : "#fff"} />
            <text x={x} y="220" textAnchor="middle" fill="white" fontSize="16">{["Visit","Enquiry","Meeting","Sale"][i]}</text>
          </g>
        ))}
      </svg>
      <p>Illustrative journey only. Actual sales depend on your offer and follow-up.</p>
    </div>
  );
}
