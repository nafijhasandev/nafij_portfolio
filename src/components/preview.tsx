import { useId } from "react";
import { ArrowUp, Check, FileText, Layers, Sparkles, Terminal } from "lucide-react";
import type { Project } from "@/content/portfolio";

const styles = {
  assistant: { color: "#45e2f6", title: "Knowledge assistant", Icon: Sparkles },
  board: { color: "#b792ff", title: "Sprint board", Icon: Layers },
  automation: { color: "#4ae5b7", title: "Release checks", Icon: Terminal },
};

function Assistant() {
  return (
    <>
      <rect x="130" y="77" width="197" height="26" rx="10" fill="#176483" />
      <text x="143" y="94" fill="#efffff">Where is the leave policy?</text>
      <Sparkles x="71" y="116" size={17} color="#55ebf8" />
      <text x="97" y="129" fill="#effaff">See section 4 of the handbook.</text>
      <rect x="98" y="140" width="123" height="23" rx="6" fill="#113744" />
      <FileText x="105" y="145" size={12} color="#5ce2fe" />
      <text x="122" y="155" fontSize="10" fill="#78efff">Handbook.pdf</text>
      <rect x="72" y="178" width="255" height="32" rx="9" fill="#111f35" stroke="#2c4353" />
      <text x="85" y="198" fill="#95a7be" fontSize="11">Ask a question…</text>
      <circle cx="310" cy="194" r="10" fill="#67eeff" />
      <ArrowUp x="303" y="187" size={14} color="#162237" />
    </>
  );
}

function Board() {
  return ["To do", "In progress", "Review"].map((column, i) => (
    <g key={column} transform={`translate(${69+i*90} 86)`}>
      <circle r="3" fill={["#feb27f", "#bb97ff", "#56edda"][i]} />
      <text x="8" y="4" fontSize="10" fill="#dae5ff">{column}</text>
      {["Brief", "Spec"].map((item, j) => (
        <g key={item} transform={`translate(-2 ${15+j*62})`}>
          <rect width="82" height="54" rx="6" fill={i === 1 ? "#35275c" : "#1b2239"} stroke={i === 1 && !j ? "#c296ff" : "#303751"} />
          <rect x="8" y="9" width={j ? 27 : 20} height="4" rx="2" fill={["#feb27f", "#bb97ff", "#56edda"][i]} />
          <path d="M8 23h61M8 30h44" stroke="#74819d" strokeWidth="2.5" />
          <circle cx="68" cy="43" r="6" fill={["#8493ff","#7f55e8","#3281a1"][(i+j)%3]} />
        </g>
      ))}
    </g>
  ));
}

function Automation() {
  return (
    <g fontFamily="var(--mono)">
      <text x="75" y="95" fill="#e8f5ff"><tspan fill="#52ffd3">$ </tspan>workflow run verify</text>
      {["Read configuration", "Check types", "Run tests"].map((command, i) => (
        <g key={command} transform={`translate(75 ${119+i*24})`}>
          <Check y="-12" size={15} color="#50f4be" />
          <text x="24" fill="#bbccdf">{command}</text>
        </g>
      ))}
      <text x="75" y="196" fill="#52ffd3">$</text>
      <rect x="91" y="185" width="7" height="13" fill="#52ffd3" />
    </g>
  );
}

export function Preview({ kind }: { kind: Project["preview"] }) {
  const id = useId();
  const { color, title, Icon } = styles[kind];
  return (
    <svg viewBox="0 0 400 245" className="w-full" aria-hidden="true" fontSize="12" fontWeight="600">
      <defs>
        <radialGradient id={id} cx=".6" cy=".76" r=".82">
          <stop stopColor={color} stopOpacity=".51" />
          <stop offset="1" stopColor={color} stopOpacity=".03" />
        </radialGradient>
      </defs>
      <rect width="400" height="245" fill="#0b1327" />
      <rect width="400" height="245" fill={`url(#${id})`} />
      {[120, 142, 164, 186, 208, 230].map((r) => (
        <circle key={r} cx="220" cy="160" r={r} stroke={color} fill="none" opacity=".14" />
      ))}
      <rect x="52" y="27" width="296" height="235" rx="13" stroke={color} strokeOpacity=".46" fill="#0a1222" />
      <Icon x="72" y="39" size={16} color={color} />
      <text x="97" y="52" fill="white">{title}</text>
      <path d="M53 66H347" stroke="#283449" />
      <path d="M305 47h23" stroke="#65738a" strokeWidth="4" strokeLinecap="round" strokeDasharray="0 9" />
      {kind === "assistant" ? <Assistant /> : kind === "board" ? <Board /> : <Automation />}
    </svg>
  );
}
