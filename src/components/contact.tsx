import { ArrowUpRight, Download } from "lucide-react";
import { profile } from "@/content/portfolio";
import { localCV } from "@/lib/links";
import { Socials } from "./identity";
import { Reveal } from "./effects";
import { Network } from "./network";
import "./contact.css";

export function Contact() {
  const cv = localCV(profile.cv);
  return (
    <section className="section" id="contact" aria-labelledby="contact-heading">
      <Network variant="contact" />
      <Reveal className="wrap flex flex-col items-center text-center">
        <span className="kicker">Contact</span>
        <h2 id="contact-heading">Let’s <span className="spectrum">talk.</span></h2>
        <p>{profile.contact}</p>
        <a className="email" href={"mailto:" + profile.email}>
          {profile.email} <ArrowUpRight aria-hidden="true" />
        </a>
        <Socials />
        {cv && <a className="btn mt-6" download href={cv}><Download aria-hidden="true" size={18} />Download CV</a>}
      </Reveal>
    </section>
  );
}
