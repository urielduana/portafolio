import SettleHeading from "./SettleHeading";
import { profile } from "../data/profile";

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="wrap contact-inner">
        <SettleHeading className="contact-title">Let's talk.</SettleHeading>
        <a className="email" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <div className="contact-actions">
          <a
            href={profile.linkedin}
            className="btn btn-primary"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            href={profile.github}
            className="btn btn-ghost"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
        <footer className="site-footer">{profile.copyright}</footer>
      </div>
    </section>
  );
}
