import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[62svh] flex-col items-start justify-center py-20">
      <span className="kicker">404</span>
      <h1 className="text-4xl md:text-6xl">Page not found</h1>
      <p className="my-6">This link may be out of date. Explore the current projects below.</p>
      <Link className="btn primary" href="/#projects"><ArrowLeft size={18} aria-hidden="true" />Back to projects</Link>
    </section>
  );
}
