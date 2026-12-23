import { ArrowDown, Award } from "lucide-react";
import { achievements, education, experience } from "@/content/portfolio";
import { Reveal } from "./effects";
import { SectionPattern } from "./section-pattern";
import "./experience.css";

export function Experience() {
  return (
    <>
      <section className="section" id="experience" aria-labelledby="experience-heading">
        <SectionPattern kind="dots" />
        <Reveal className="wrap experience-layout">
          <div>
            <span className="kicker">Career</span>
            <h2 id="experience-heading">Work experience</h2>
            <nav aria-label="More about my background" className="background-links">
              <a href="#leadership">Leadership &amp; achievements <ArrowDown size={16} aria-hidden="true" /></a>
              <a href="#education">Education &amp; training <ArrowDown size={16} aria-hidden="true" /></a>
            </nav>
          </div>
          <ol className="timeline">
            {experience.map(({ organization, location, role, summary }) => (
              <li key={organization}>
                <div className="institution">{organization} <span>· {location}</span></div>
                <h3>{role}</h3>
                <p>{summary}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>
      <section className="section" id="leadership" aria-labelledby="leadership-heading">
        <SectionPattern kind="dots" />
        <Reveal className="wrap experience-layout">
          <div>
            <span className="kicker">Community</span>
            <h2 id="leadership-heading">Leadership &amp; achievements</h2>
          </div>
          <ul className="honors">
            {achievements.map(({ title, organization }) => (
              <li key={title}>
                <Award size={23} aria-hidden="true" />
                <div><h3>{title}</h3><p>{organization}</p></div>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
      <section className="section" id="education" aria-labelledby="education-heading">
        <SectionPattern kind="dots" />
        <Reveal className="wrap experience-layout">
          <div>
            <span className="kicker">Qualifications</span>
            <h2 id="education-heading">Education &amp; training</h2>
          </div>
          <ul className="timeline">
            {education.map(({ institution, program, details }) => (
              <li key={institution}>
                <div className="institution">{institution}</div>
                <h3>{program}</h3>
                <p>{details}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </>
  );
}
