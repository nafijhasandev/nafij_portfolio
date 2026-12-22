import { processSteps, profile } from "@/content/portfolio";
import { Reveal } from "./effects";
import "./about.css";

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <Reveal className="wrap about-grid">
        <div className="bio">
          <span className="kicker">About me</span>
          <h2 id="about-heading">Hi, I’m <span className="spectrum">{profile.name}.</span></h2>
          {profile.about.map((text) => <p key={text}>{text}</p>)}
        </div>
        <div className="process">
          <h3>How I Work</h3>
          <ol>
            {processSteps.map(({ title, body }) => (
              <li key={title}><p><strong>{title}.</strong> {body}</p></li>
            ))}
          </ol>
        </div>
      </Reveal>
    </section>
  );
}
