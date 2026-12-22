import { ArrowDownRight, Mail } from "lucide-react";
import { profile } from "@/content/portfolio";
import { CodeDemo } from "./code-demo";
import { HeroBackground } from "./hero-background";
import { Socials } from "./identity";
import "./hero.css";

export function Hero() {
  const [first, lead, highlight, punctuation, last] = profile.headline;
  return (
    <section id="home" className="hero" aria-labelledby="headline">
      <HeroBackground />
      <div className="wrap hero-inner">
        <div className="intro">
          <div className="hero-identity">
            <div className="hero-name">{profile.name}</div>
            <div className="eyebrow">
              <span className="role">{profile.role}</span> <span>·</span> <span>{profile.experience}</span>
            </div>
          </div>
          <h1 id="headline">
            <span>{first}</span>
            <span>{lead}<span className="spectrum">{highlight}</span>{punctuation}</span>
            <span>{last.slice(0,-1)}<span className="accent">{last.slice(-1)}</span></span>
          </h1>
          <p>{profile.description}</p>
          <div className="hero-buttons flex flex-wrap items-center gap-4">
            <a href="#projects" className="btn primary">Explore My Projects <ArrowDownRight size={20} aria-hidden="true" /></a>
            <a href="#contact" className="btn"><Mail size={18} aria-hidden="true" /> Contact Me</a>
          </div>
          <Socials />
        </div>
        <CodeDemo />
      </div>
    </section>
  );
}
