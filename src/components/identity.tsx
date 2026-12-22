import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/content/portfolio";
import mark from "@/app/icon.svg";

export function Brand() {
  return (
    <Link href="/#home" className="brand inline-flex items-center gap-2.5">
      <Image src={mark} alt="" width={47} height={37} unoptimized />
      <span>{profile.name}</span>
    </Link>
  );
}

function ProfileIcon({ network }: { network: "GitHub" | "LinkedIn" }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      {network === "GitHub" ? (
        <path d="M12 .7A11.6 11.6 0 0 0 8.34 23.3c.58.1.8-.25.8-.56v-2.16c-3.24.7-3.92-1.38-3.92-1.38-.52-1.35-1.29-1.7-1.29-1.7-1.06-.73.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.03 1.78 2.72 1.27 3.39.97.1-.75.4-1.27.74-1.56-2.59-.29-5.31-1.29-5.31-5.74 0-1.27.45-2.31 1.19-3.12-.12-.3-.52-1.5.11-3.1 0 0 .98-.32 3.2 1.18a11.2 11.2 0 0 1 5.83 0c2.22-1.5 3.2-1.18 3.2-1.18.63 1.6.23 2.8.11 3.1a4.5 4.5 0 0 1 1.19 3.12c0 4.46-2.72 5.44-5.32 5.73.42.36.79 1.07.79 2.16v3.19c0 .31.21.68.8.56A11.6 11.6 0 0 0 12 .7Z" />
      ) : (
        <path fillRule="evenodd" d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Zm2 8h3v10H5V9Zm1.5-5.2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM10 9h3v1.4c.5-.95 1.6-1.7 3.2-1.7 3.1 0 3.8 2 3.8 4.7V19h-3.2v-5c0-1.2 0-2.6-1.7-2.6s-1.9 1.3-1.9 2.5V19H10V9Z" />
      )}
    </svg>
  );
}

export function Socials() {
  return (
    <div className="socials flex items-center">
      {(["GitHub", "LinkedIn"] as const).map((network) => (
        <a key={network} href={network === "GitHub" ? profile.github : profile.linkedin}
          target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2">
          <ProfileIcon network={network} />
          {network}
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}
