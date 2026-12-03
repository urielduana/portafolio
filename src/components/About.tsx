import SettleHeading from "./SettleHeading";

export default function About() {
  return (
    <section id="about" className="wrap about">
      <SettleHeading className="h2">Outside work</SettleHeading>
      <div className="about-copy">
        <p className="about-lead">
          Online I'm vadose. I run Linux, tinker with my homelab and have a soft
          spot for geckos.
        </p>
        <p className="about-langs">
          Spanish (native), English (B2), French (basic).
        </p>
      </div>
    </section>
  );
}
