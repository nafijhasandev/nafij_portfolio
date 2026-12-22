import { useId } from "react";
import { Camera, FileText, Headphones, House, ShoppingBag, Sparkles, Watch, Wifi } from "lucide-react";
import type { Project } from "@/content/portfolio";

function Reader() {
  return (
    <>
      <g transform="translate(77 29) rotate(-6 67 76)">
        <rect width="134" height="149" rx="10" fill="var(--midnight)" stroke="var(--steel)" />
        <FileText x="15" y="16" size={24} color="var(--snow)" />
        <text x="48" y="33" fill="var(--snow)">PDF</text>
        <path d="M17 54h93M17 65h82M17 76h99M17 126h78" stroke="var(--steel)" strokeWidth="4" />
        <path d="M17 91h99M17 103h65" stroke="var(--snow)" strokeWidth="6" />
      </g>
      <g transform="translate(163 59)">
        <rect width="160" height="96" fill="var(--navy)" stroke="var(--snow)" rx="13" />
        <Sparkles x="15" y="13" size={16} color="var(--snow)" />
        <text x="39" y="26" fill="var(--snow)">reflect</text>
        <path d="M16 42h123M16 51h93" stroke="var(--steel)" strokeWidth="3" />
        <rect x="15" y="62" width="80" height="22" rx="6" fill="var(--midnight)" />
        <text x="25" y="77" fontSize="10" fill="var(--snow)">[1] Source</text>
      </g>
    </>
  );
}

function Shop() {
  return (
    <g transform="translate(65 37)">
      <rect width="270" height="134" rx="12" fill="var(--navy)" stroke="var(--steel)" />
      <ShoppingBag x="16" y="12" size={17} color="var(--snow)" />
      <text x="42" y="25" fill="var(--snow)">Bichitro</text>
      <path d="M213 21h40" stroke="var(--steel)" strokeWidth="4" strokeLinecap="round" strokeDasharray="0 9" />
      {[Headphones, Camera, Watch].map((Icon, i) => (
        <g key={i} transform={`translate(${16+i*82} 41)`}>
          <rect width="74" height="58" rx="6" fill={["var(--midnight)", "var(--slate)", "var(--steel)"][i]} />
          <Icon x="20" y="12" size={34} strokeWidth={1.4} color={i === 2 ? "var(--navy)" : "var(--snow)"} />
          <path d="M2 71h31" stroke="var(--steel)" strokeWidth="4" />
          <path d="M59 71h13M65.5 64.5v13" stroke="var(--snow)" strokeWidth="2" />
        </g>
      ))}
    </g>
  );
}

function Puzzle() {
  return (
    <g transform="translate(120 24) rotate(-6 80 80)">
      <rect width="160" height="160" rx="14" fill="var(--navy)" stroke="var(--steel)" />
      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 0, 15].map((n, i) => n > 0 && (
        <g key={n} transform={`translate(${8+i%4*37} ${8+Math.floor(i/4)*37})`}>
          <rect width="33" height="33" rx="6" fill={n === 15 ? "var(--snow)" : "var(--slate)"} />
          <text x="16.5" y="22" textAnchor="middle" fontSize="15" fill={n === 15 ? "var(--navy)" : "var(--snow)"}>{n}</text>
        </g>
      ))}
    </g>
  );
}

function Residence() {
  return (
    <>
      <path d="M85 59h42l45 45-45 45H85M315 59h-42l-45 45 45 45h42" stroke="var(--steel)" fill="none" strokeWidth="1.5" />
      {[85,315].map(x => [59,149].map(y => (
        <g key={x + "-" + y}>
          <circle cx={x} cy={y} r="12" fill="var(--midnight)" stroke="var(--steel)" />
          <circle cx={x} cy={y} r="4" fill="var(--snow)" />
        </g>
      )))}
      <circle cx="200" cy="104" r="66" fill="var(--midnight)" stroke="var(--steel)" />
      <House x="157" y="59" size={86} color="var(--snow)" strokeWidth={1.2} />
      <rect x="182" y="98" width="36" height="44" fill="var(--midnight)" />
      <Wifi x="184" y="97" size={32} color="var(--snow)" />
    </>
  );
}

const visuals = {
  reader: { color: "var(--steel)", Illustration: Reader },
  shop: { color: "#b7c3d4", Illustration: Shop },
  puzzle: { color: "var(--snow)", Illustration: Puzzle },
  residence: { color: "var(--slate)", Illustration: Residence },
};

export function Preview({ kind }: { kind: Project["preview"] }) {
  const id = useId();
  const { color, Illustration } = visuals[kind];
  return (
    <svg viewBox="0 0 400 208" className="w-full" aria-hidden="true" fontSize="12" fontWeight="600">
      <defs>
        <radialGradient id={id} cx=".55" cy=".63" r=".78">
          <stop stopColor={color} stopOpacity=".48" />
          <stop offset="1" stopColor={color} stopOpacity=".03" />
        </radialGradient>
      </defs>
      <rect width="400" height="208" fill="var(--navy)" />
      <rect width="400" height="208" fill={`url(#${id})`} />
      {[103, 128, 153, 178, 203, 228].map(r => (
        <circle key={r} cx="200" cy="104" r={r} stroke={color} fill="none" opacity=".14" />
      ))}
      <Illustration />
    </svg>
  );
}
