import { experience } from "@/content/portfolio";
import { Reveal } from "./effects";
import "./experience.css";

export function Experience() {
  const { role, duration, organization, dates, responsibilities, contributions } = experience;
  const pending = !organization && !dates && !responsibilities && !contributions;
  return (
    <section className="section" id="experience" aria-labelledby="experience-heading">
      <Reveal className="wrap experience-layout">
        <div>
          <span className="kicker">Experience</span>
          <h2 id="experience-heading">My timeline</h2>
        </div>
        <ol className="timeline">
          <li>
            <span className="duration">{duration}</span>
            <h3>{role}</h3>
            {pending ? (
              <p>Timeline placeholder. Organization, dates, responsibilities, and contributions are pending.</p>
            ) : (
              <>
                <p>{[organization, dates].filter(Boolean).join(" · ")}</p>
                {responsibilities && <p>{responsibilities}</p>}
                {contributions && <p>{contributions}</p>}
              </>
            )}
          </li>
        </ol>
      </Reveal>
    </section>
  );
}
