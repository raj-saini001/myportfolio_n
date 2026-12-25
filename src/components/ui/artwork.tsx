import type { RajClientMark, RajProject } from "@/data/raj"

export function PlusMinus() {
  return (
    <svg
      className="ppf-pm"
      viewBox="0 0 18 18"
      width={18}
      height={18}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      aria-hidden="true"
    >
      <circle cx="9" cy="9" r="8.2" />
      <path d="M5 9h8" strokeLinecap="round" />
      <path className="ppf-pm-v" d="M9 5v8" strokeLinecap="round" />
    </svg>
  )
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 14 14"
      width={14}
      height={14}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 10 10 4M5 4h5v5" />
    </svg>
  )
}

export function SunIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      width={13}
      height={13}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="3" />
      <path d="M8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M12.6 3.4l-1.1 1.1M4.5 11.5l-1.1 1.1" />
    </svg>
  )
}

export function MoonIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      width={13}
      height={13}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M13.5 9.8A5.8 5.8 0 0 1 6.2 2.5a5.8 5.8 0 1 0 7.3 7.3Z" />
    </svg>
  )
}

export function LogoMark() {
  return (
    <svg
      className="ppf-logo"
      viewBox="0 0 22 22"
      width={22}
      height={22}
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="11" cy="4" r="2.8" />
      <rect x="2" y="9" width="18" height="2.8" rx="1.4" />
      <path d="M9.6 12.6h2.8L6.6 20.4a1.5 1.5 0 0 1-2.4-1.8zM12.4 12.6H9.6l5.8 7.8a1.5 1.5 0 0 0 2.4-1.8z" />
    </svg>
  )
}

export function ClientMark({ mark }: { mark: RajClientMark["mark"] }) {
  const common = { viewBox: "0 0 20 20", width: 20, height: 20, "aria-hidden": true as const }
  switch (mark) {
    case "orbit":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth={2.6}>
          <circle cx="10" cy="10" r="6.6" />
          <circle cx="16" cy="4" r="2.2" fill="currentColor" stroke="none" />
        </svg>
      )
    case "wave":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round">
          <path d="M2 6.5c2.7-2.6 5.3-2.6 8 0s5.3-2.6 8 0" />
          <path d="M2 13.5c2.7-2.6 5.3-2.6 8 0s5.3-2.6 8 0" />
        </svg>
      )
    case "hash":
      return (
        <svg {...common} fill="currentColor">
          <rect x="6" y="1.5" width="3" height="17" rx="1.5" />
          <rect x="11" y="1.5" width="3" height="17" rx="1.5" />
          <rect x="1.5" y="6" width="17" height="3" rx="1.5" />
          <rect x="1.5" y="11" width="17" height="3" rx="1.5" />
        </svg>
      )
    case "stack":
      return (
        <svg {...common} fill="currentColor">
          <path d="M10 1.5 18.5 6 10 10.5 1.5 6z" />
          <path d="m3.4 9.6 6.6 3.5 6.6-3.5 1.9 1-8.5 4.5-8.5-4.5z" opacity=".75" />
          <path d="m3.4 13.1 6.6 3.5 6.6-3.5 1.9 1-8.5 4.5-8.5-4.5z" opacity=".5" />
        </svg>
      )
    case "spark":
      return (
        <svg {...common} fill="currentColor">
          <path d="M10 .8c.6 5 2.2 7.2 9.2 9.2-7 2-8.6 4.2-9.2 9.2-.6-5-2.2-7.2-9.2-9.2C7.8 8 9.4 5.8 10 .8z" />
        </svg>
      )
    case "half":
    default:
      return (
        <svg {...common}>
          <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth={2.2} />
          <path d="M10 2a8 8 0 0 1 0 16z" fill="currentColor" />
        </svg>
      )
  }
}

export function DrawnPortrait({ uid, look }: { uid: string; look: { x: number; y: number } }) {
  const bg = uid + "-pbg"
  const clip = uid + "-lens"
  return (
    <svg viewBox="0 0 120 120" width={120} height={120} role="img" aria-hidden="true">
      <defs>
        <linearGradient id={bg} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e4e4e4" />
          <stop offset="1" stopColor="#bdbdbd" />
        </linearGradient>
        <clipPath id={clip}>
          <rect x="43.5" y="45.5" width="15" height="12.5" rx="5" />
          <rect x="61.5" y="45.5" width="15" height="12.5" rx="5" />
        </clipPath>
      </defs>
      <rect width="120" height="120" fill={"url(#" + bg + ")"} />
      <g transform="translate(-18 -6) scale(1.3)">
        {/* shoulders */}
        <path d="M4 120c2-20 22-30 56-31 34 1 54 11 56 31z" fill="#141414" />
        <path d="M48 89c3 5 21 5 24 0" fill="none" stroke="#2c2c2c" strokeWidth={2} />
        {/* neck */}
        <path d="M49 74v14c6 5 16 5 22 0V74z" fill="#9a9a9a" />
        {/* ears */}
        <ellipse cx="38.5" cy="57" rx="4" ry="6.5" fill="#a8a8a8" />
        <ellipse cx="81.5" cy="57" rx="4" ry="6.5" fill="#a8a8a8" />
        {/* face */}
        <ellipse cx="60" cy="54" rx="21.5" ry="26" fill="#bcbcbc" />
        <path d="M40 55c1 10 4 17 9 21" fill="none" stroke="#adadad" strokeWidth={2} />
        {/* hair */}
        <path
          d="M38.5 52c-2-17 6.5-27 21.5-27 15 0 23.5 10 21.5 27-2.2-8.2-6-13-9.2-14-4.2 2.4-18.2 3.2-26.2-.2-3.4 2-6.2 6.8-7.6 14.2z"
          fill="#262626"
        />
        <path d="M42.5 34c6-12 29-12 36 0-7-4.8-24.5-5.6-36 0z" fill="#171717" />
        {/* subtle stubble / smile */}
        <path d="M51 69.5q9 4.5 18 0" fill="none" stroke="#5e5e5e" strokeWidth={1.3} strokeLinecap="round" />
        <path
          d="M42 63c2.4 12.2 9.5 19.5 18 20 8.5-.5 15.6-7.8 18-20"
          fill="none"
          stroke="#969696"
          strokeWidth={1.6}
          strokeLinecap="round"
          opacity=".65"
        />
        {/* nose */}
        <path
          d="M60 53q-1.5 6.8-3.4 8.2 3.3 1.7 6.4 0"
          fill="none"
          stroke="#8a8a8a"
          strokeWidth={1.1}
          strokeLinecap="round"
        />
        {/* brows */}
        <path
          d="M44.5 45.2q5.8-3.2 11.2.2M64.3 45.4q5.6-3.2 11.2-.2"
          fill="none"
          stroke="#262626"
          strokeWidth={2}
          strokeLinecap="round"
        />
        {/* eyes */}
        <g className="ppf-eyes">
          <ellipse cx="51" cy="52" rx="3" ry="2.1" fill="#f3f3f3" />
          <ellipse cx="69" cy="52" rx="3" ry="2.1" fill="#f3f3f3" />
          <g
            className="ppf-pupils"
            style={{ transform: "translate(" + look.x.toFixed(2) + "px," + look.y.toFixed(2) + "px)" }}
          >
            <circle cx="51" cy="52" r="1.45" fill="#161616" />
            <circle cx="69" cy="52" r="1.45" fill="#161616" />
          </g>
        </g>
        {/* glasses */}
        <g fill="rgba(255,255,255,.1)" stroke="#1d1d1d" strokeWidth={1.3}>
          <rect x="43.5" y="45.5" width="15" height="12.5" rx="5" />
          <rect x="61.5" y="45.5" width="15" height="12.5" rx="5" />
        </g>
        <path
          d="M58.5 50.6q1.5-1.4 3 0M43.5 50l-4.8 1.8M76.5 50l4.8 1.8"
          fill="none"
          stroke="#1d1d1d"
          strokeWidth={1.2}
        />
        <g clipPath={"url(#" + clip + ")"}>
          <path className="ppf-glint" d="M40 62 52 42h4L44 62z" fill="rgba(255,255,255,.78)" />
        </g>
      </g>
    </svg>
  )
}

const KEY_COLORS = [
  "#ff6b6b",
  "#ffd166",
  "#06d6a0",
  "#118ab2",
  "#ef476f",
  "#8338ec",
  "#3a86ff",
  "#fb5607",
  "#ffbe0b",
  "#2ec4b6",
  "#e0e0e0",
  "#ff006e",
]

export function ProjectArt({
  preset,
  accent,
  uid,
  label,
}: {
  preset: RajProject["art"]
  accent: string
  uid: string
  label: string
}) {
  const g = uid + "-g"
  const box = {
    viewBox: "0 0 160 160",
    preserveAspectRatio: "xMidYMid slice",
    width: 160,
    height: 160,
    "aria-hidden": true as const,
  }

  switch (preset) {
    case "gis":
      return (
        <svg {...box}>
          <defs>
            <linearGradient id={g} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#dce9e3" />
              <stop offset="1" stopColor="#c5dbd2" />
            </linearGradient>
          </defs>
          <rect width="160" height="160" fill={"url(#" + g + ")"} />
          {/* topographic grid */}
          <g stroke="#2f5c57" strokeOpacity=".15" strokeWidth="1">
            {Array.from({ length: 8 }, (_, i) => (
              <path key={i} d={"M0 " + (i * 22 + 8) + "h160M" + (i * 22 + 8) + " 0v160"} />
            ))}
          </g>
          {/* roads */}
          <path d="M-8 118 Q64 98 168 38" fill="none" stroke="#fff" strokeWidth="6" strokeOpacity=".75" />
          <path d="M32 -8 Q68 82 126 168" fill="none" stroke="#fff" strokeWidth="4" strokeOpacity=".7" />
          {/* land polygon */}
          <polygon
            points="44,54 106,42 122,92 86,118 42,102"
            fill={accent}
            fillOpacity=".28"
            stroke={accent}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle cx="84" cy="79" r="24" fill="none" stroke={accent} strokeWidth="1.2" strokeDasharray="3 3" />
          {/* pin */}
          <path
            d="M84 58c-7 0-12 5.4-12 12 0 8.5 12 20 12 20s12-11.5 12-20c0-6.6-5-12-12-12z"
            fill="#141414"
          />
          <circle cx="84" cy="70" r="4.5" fill={accent} />
          {/* leaflet zoom pill */}
          <rect x="12" y="12" width="16" height="30" rx="4" fill="#fff" fillOpacity=".92" />
          <path d="M17 20h6M20 17v6M17 34h6" stroke="#141414" strokeWidth="1.6" strokeLinecap="round" />
          {/* subtle badge */}
          <rect x="12" y="130" width="60" height="18" rx="9" fill="#141414" />
          <circle cx="22" cy="139" r="3" fill="#2fd06f" />
          <text x="29" y="142" fontSize="7.2" fontWeight="700" fill="#fff" fontFamily="Inter,system-ui,sans-serif">
            RISK LOW
          </text>
        </svg>
      )

    case "resort":
      return (
        <svg {...box}>
          <defs>
            <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#8bbeb4" />
              <stop offset="1" stopColor="#35635c" />
            </linearGradient>
          </defs>
          <rect width="160" height="160" fill={"url(#" + g + ")"} />
          <circle cx="122" cy="36" r="18" fill="#f7eed9" />
          <circle cx="122" cy="36" r="24" fill="#f7eed9" opacity=".2" />
          {/* sky lines */}
          <path d="M0 102h160v58H0z" fill="#eceae2" />
          {/* resort facade */}
          <rect x="24" y="64" width="112" height="60" rx="3" fill="#faf8f3" />
          <rect x="18" y="56" width="124" height="10" rx="2" fill="#1c1c1c" />
          {/* arches */}
          <path d="M40 124v-28a10 10 0 0 1 20 0v28z" fill="#1c1c1c" />
          <path d="M70 124v-32a10 10 0 0 1 20 0v32z" fill={accent} />
          <path d="M100 124v-28a10 10 0 0 1 20 0v28z" fill="#1c1c1c" />
          {/* garden & water strip */}
          <rect x="0" y="124" width="160" height="12" fill="#4f8266" />
          <rect x="0" y="136" width="160" height="24" fill="#d7d5cc" />
          <rect x="34" y="140" width="92" height="12" rx="6" fill="#1c1c1c" />
          <text
            x="80"
            y="148.5"
            textAnchor="middle"
            fontSize="6.6"
            fontWeight="700"
            fill="#fff"
            letterSpacing="1.2"
            fontFamily="Inter,system-ui,sans-serif"
          >
            RESORT · ₹11K+
          </text>
        </svg>
      )

    case "erp":
      return (
        <svg {...box}>
          <rect width="160" height="160" fill="#1c1c1c" />
          {/* back accent card */}
          <g transform="rotate(-8 80 80)">
            <rect x="22" y="34" width="112" height="82" rx="10" fill={accent} />
          </g>
          {/* front dashboard card */}
          <rect x="26" y="36" width="108" height="88" rx="10" fill="#f7f7f7" />
          <rect x="36" y="48" width="38" height="6" rx="3" fill="#111" />
          <circle cx="118" cy="51" r="6" fill={accent} />
          {/* mini stat boxes */}
          <rect x="36" y="62" width="42" height="24" rx="5" fill="#e9e9e9" />
          <rect x="82" y="62" width="42" height="24" rx="5" fill="#141414" />
          <rect x="42" y="69" width="18" height="4" rx="2" fill="#999" />
          <rect x="42" y="76" width="28" height="4" rx="2" fill="#111" />
          <text x="90" y="78" fontSize="11" fontWeight="800" fill={accent} fontFamily="Inter,system-ui,sans-serif">
            ₹
          </text>
          <rect x="100" y="71" width="18" height="4" rx="2" fill="#fff" opacity=".8" />
          {/* rows */}
          <rect x="36" y="94" width="88" height="8" rx="4" fill="#e9e9e9" />
          <circle cx="42" cy="98" r="2.2" fill="#2fd06f" />
          <rect x="36" y="106" width="72" height="8" rx="4" fill="#e9e9e9" />
          <circle cx="42" cy="110" r="2.2" fill={accent} />
        </svg>
      )

    case "learncode":
      return (
        <svg {...box}>
          <rect width="160" height="160" fill="#eceae3" />
          <rect x="16" y="24" width="128" height="112" rx="12" fill="#141414" />
          {/* window dots */}
          <circle cx="29" cy="37" r="3" fill="#ff5f56" />
          <circle cx="39" cy="37" r="3" fill="#ffbd2e" />
          <circle cx="49" cy="37" r="3" fill="#27c93f" />
          <rect x="102" y="34" width="28" height="6" rx="3" fill="#2c2c2c" />
          {/* code bars */}
          <rect x="28" y="54" width="38" height="5" rx="2.5" fill={accent} />
          <rect x="70" y="54" width="44" height="5" rx="2.5" fill="#5b5b5b" />
          <rect x="38" y="66" width="52" height="5" rx="2.5" fill="#f3f3f3" />
          <rect x="94" y="66" width="22" height="5" rx="2.5" fill="#06d6a0" />
          <rect x="38" y="78" width="28" height="5" rx="2.5" fill="#ffd166" />
          <rect x="70" y="78" width="58" height="5" rx="2.5" fill="#4f4f4f" />
          <rect x="28" y="90" width="22" height="5" rx="2.5" fill={accent} />
          {/* big glyph badge */}
          <rect x="28" y="106" width="104" height="20" rx="6" fill="#222" />
          <text
            x="38"
            y="119.5"
            fontSize="10"
            fontWeight="700"
            fill={accent}
            fontFamily="ui-monospace,monospace"
          >
            &lt;/&gt; LEARN
          </text>
          <rect x="114" y="111" width="6" height="10" rx="1" fill="#fff" />
        </svg>
      )

    case "kanban":
      return (
        <svg {...box}>
          <rect width="160" height="160" fill="#2a2a2a" />
          <g transform="rotate(-12 80 80)">
            <rect x="24" y="42" width="96" height="68" rx="8" fill={accent} />
          </g>
          <g transform="rotate(5 80 80)">
            <rect x="34" y="42" width="96" height="72" rx="8" fill="#f5f5f5" />
            <rect x="44" y="53" width="32" height="6" rx="3" fill="#111" />
            <circle cx="116" cy="56" r="5" fill={accent} />
            <rect x="44" y="68" width="76" height="10" rx="4" fill="#e5e5e5" />
            <rect x="44" y="83" width="62" height="10" rx="4" fill="#e5e5e5" />
            <rect x="44" y="98" width="44" height="8" rx="4" fill="#141414" />
          </g>
        </svg>
      )

    case "kinetic":
      return (
        <svg {...box}>
          <rect width="160" height="160" fill="#111" />
          <circle cx="106" cy="54" r="42" fill={accent} />
          <path d="M56 66c14-8 28 8 42 0s28 8 42 0v94H56z" fill="#111" />
          <path d="M56 78c14-8 28 8 42 0s28 8 42 0" fill="none" stroke={accent} strokeWidth="2.2" opacity=".65" />
          <path d="M10 92c18-10 34 10 52 0" fill="none" stroke="#fff" strokeWidth="1.5" opacity=".35" />
          <text
            x="12"
            y="132"
            fontSize="30"
            fontWeight="800"
            fill="#f2f2f2"
            fontFamily="Inter,system-ui,sans-serif"
            letterSpacing="-1.5"
          >
            CYBER
          </text>
          <text
            x="13"
            y="147"
            fontSize="7"
            fill="#9b9b9b"
            fontFamily="Inter,system-ui,sans-serif"
            letterSpacing="1.6"
          >
            GSAP · MOTION
          </text>
          <text
            x="13"
            y="22"
            fontSize="7"
            fill="#9b9b9b"
            fontFamily="Inter,system-ui,sans-serif"
            letterSpacing="1.5"
          >
            CLONE
          </text>
        </svg>
      )

    case "billing":
      return (
        <svg {...box}>
          <rect width="160" height="160" fill="#efede6" />
          <g stroke="#111" strokeOpacity=".06">
            {Array.from({ length: 8 }, (_, i) => (
              <path key={i} d={"M0 " + (i * 20 + 10) + "h160M" + (i * 20 + 10) + " 0v160"} />
            ))}
          </g>
          {/* receipt paper */}
          <path
            d="M36 18h88v122l-7-5-7 5-7-5-7 5-7-5-7 5-7-5-7 5-7-5-7 5-7-5-7 5-7-5-7 5z"
            fill="#fff"
          />
          <rect x="48" y="32" width="38" height="6" rx="3" fill="#111" />
          <rect x="92" y="30" width="22" height="10" rx="5" fill={accent} />
          <path d="M48 48h64" stroke="#e4e4e4" strokeWidth="1.5" strokeDasharray="3 2" />
          <rect x="48" y="58" width="34" height="4" rx="2" fill="#bdbdbd" />
          <rect x="94" y="58" width="18" height="4" rx="2" fill="#111" />
          <rect x="48" y="70" width="40" height="4" rx="2" fill="#bdbdbd" />
          <rect x="94" y="70" width="18" height="4" rx="2" fill="#111" />
          <rect x="48" y="82" width="28" height="4" rx="2" fill="#bdbdbd" />
          <rect x="94" y="82" width="18" height="4" rx="2" fill="#111" />
          <path d="M48 96h64" stroke="#e4e4e4" strokeWidth="1.5" />
          <text x="48" y="114" fontSize="11" fontWeight="800" fill="#111" fontFamily="Inter,system-ui,sans-serif">
            GST
          </text>
          <text
            x="112"
            y="114"
            textAnchor="end"
            fontSize="11"
            fontWeight="800"
            fill="#111"
            fontFamily="Inter,system-ui,sans-serif"
          >
            +18%
          </text>
          <rect x="48" y="122" width="64" height="8" rx="4" fill={accent} />
        </svg>
      )

    case "calc":
    default:
      return (
        <svg {...box}>
          <rect width="160" height="160" fill={accent} />
          <circle cx="24" cy="138" r="44" fill="#fff" opacity=".2" />
          <rect x="38" y="16" width="84" height="128" rx="18" fill="#111" />
          <rect x="48" y="28" width="64" height="30" rx="8" fill="#232323" />
          <text
            x="104"
            y="50"
            textAnchor="end"
            fontSize="18"
            fontWeight="700"
            fill="#fff"
            fontFamily="Inter,system-ui,sans-serif"
          >
            42
          </text>
          {Array.from({ length: 12 }, (_, i) => {
            const c = i % 3
            const r = Math.floor(i / 3)
            const isEq = i === 11
            return (
              <rect
                key={i}
                x={48 + c * 22}
                y={66 + r * 17}
                width="18"
                height="13"
                rx="4"
                fill={isEq ? accent : KEY_COLORS[(i + 2) % KEY_COLORS.length]}
                fillOpacity={isEq ? 1 : 0.24}
              />
            )
          })}
          <text
            x="101"
            y="129.5"
            textAnchor="middle"
            fontSize="10"
            fontWeight="800"
            fill="#111"
            fontFamily="Inter,system-ui,sans-serif"
          >
            =
          </text>
          <text x="80" y="156" textAnchor="middle" fontSize="6" fill="transparent">
            {label}
          </text>
        </svg>
      )
  }
}
