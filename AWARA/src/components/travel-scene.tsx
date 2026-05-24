"use client";

import { motion } from "framer-motion";

const districts = [
  { name: "Spiti", x: 67, y: 23, color: "#54d6c2" },
  { name: "Kaza", x: 58, y: 35, color: "#eecf8b" },
  { name: "Nako", x: 74, y: 43, color: "#ff7a63" },
  { name: "Dharamshala", x: 28, y: 66, color: "#9b8cff" },
  { name: "Manali", x: 44, y: 48, color: "#54d6c2" },
  { name: "Shimla", x: 50, y: 79, color: "#eecf8b" },
  { name: "Kasol", x: 38, y: 54, color: "#ff7a63" },
  { name: "Chamba", x: 24, y: 42, color: "#9b8cff" },
];

const outline =
  "M20 29 C25 14 38 10 48 15 C54 7 66 12 72 20 C83 24 90 37 85 48 C91 57 84 68 73 68 C70 80 58 89 45 85 C35 93 22 86 24 73 C11 68 8 52 18 43 C12 38 14 33 20 29 Z";

export default function TravelScene() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[2rem]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_58%_34%,rgba(84,214,194,0.22),transparent_26%),radial-gradient(circle_at_28%_70%,rgba(238,207,139,0.16),transparent_28%)]" />
      <motion.div
        className="absolute inset-6"
        animate={{ rotateZ: [0, 1.8, -1.2, 0], y: [0, -8, 5, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 100 100" className="h-full w-full drop-shadow-[0_30px_80px_rgba(84,214,194,0.22)]">
          <defs>
            <linearGradient id="hp-fill" x1="14" y1="10" x2="88" y2="90">
              <stop offset="0%" stopColor="#173f4a" />
              <stop offset="52%" stopColor="#0f2b3b" />
              <stop offset="100%" stopColor="#07131f" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="1.8" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <motion.path
            d={outline}
            fill="url(#hp-fill)"
            stroke="#eecf8b"
            strokeWidth="0.65"
            animate={{ pathLength: [0.82, 1, 0.82] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <path d={outline} fill="none" stroke="#54d6c2" strokeWidth="3" opacity="0.08" />

          <g opacity="0.26" stroke="#f7f4ec" strokeWidth="0.22" fill="none">
            <path d="M24 38 C36 43 46 38 53 24" />
            <path d="M19 58 C36 62 52 58 78 49" />
            <path d="M35 18 C44 34 42 52 33 78" />
            <path d="M55 17 C59 35 64 49 82 62" />
            <path d="M43 85 C52 68 58 54 75 41" />
          </g>

          <motion.path
            d="M28 66 C32 51 39 55 44 48 C50 39 53 36 58 35 C62 31 64 25 67 23 C69 29 72 36 74 43"
            fill="none"
            stroke="#54d6c2"
            strokeWidth="0.72"
            strokeLinecap="round"
            strokeDasharray="4 3"
            animate={{ strokeDashoffset: [0, -42] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
          />
          <motion.path
            d="M24 42 C31 43 35 48 38 54 C42 62 46 72 50 79"
            fill="none"
            stroke="#eecf8b"
            strokeWidth="0.55"
            strokeLinecap="round"
            strokeDasharray="3 4"
            animate={{ strokeDashoffset: [0, -32] }}
            transition={{ duration: 5.8, repeat: Infinity, ease: "linear" }}
          />

          {districts.map((district, index) => (
            <g key={district.name} filter="url(#glow)">
              <motion.circle
                cx={district.x}
                cy={district.y}
                r="2.2"
                fill={district.color}
                animate={{ r: [2.1, 3.4, 2.1], opacity: [0.82, 1, 0.82] }}
                transition={{
                  duration: 2.2,
                  delay: index * 0.18,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.circle
                cx={district.x}
                cy={district.y}
                r="4.8"
                fill="none"
                stroke={district.color}
                strokeWidth="0.35"
                animate={{ r: [3.8, 7.2], opacity: [0.42, 0] }}
                transition={{
                  duration: 2.2,
                  delay: index * 0.18,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
              />
              <text
                x={district.x + (district.x > 68 ? -3 : 3)}
                y={district.y - 3}
                textAnchor={district.x > 68 ? "end" : "start"}
                className="fill-mist text-[3.1px] font-black"
                stroke="#07090f"
                strokeWidth="0.55"
                paintOrder="stroke"
              >
                {district.name}
              </text>
            </g>
          ))}
        </svg>
      </motion.div>

      <div className="pointer-events-none absolute inset-x-6 top-6 flex items-center justify-between text-xs font-black uppercase tracking-[0.22em] text-gold/80">
        <span>Himachal AI Map</span>
        <span>Live Route Pulse</span>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.08),transparent)] opacity-60" />
    </div>
  );
}
