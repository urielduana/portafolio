import SettleHeading from "./SettleHeading";
import { education, jobs } from "../data/jobs";

export default function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="wrap experience-inner">
        <SettleHeading className="h2">Experience</SettleHeading>
        <div>
          {jobs.map((job) => (
            <article key={job.company} className="job">
              <div className="job-head">
                <h3>{job.company}</h3>
                <div className="job-meta">
                  {job.role}
                  <br />
                  {job.dates}
                </div>
              </div>
              <ul>
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
          <article className="job edu">
            <div className="job-head">
              <h3>{education.school}</h3>
              <div className="job-meta">{education.dates}</div>
            </div>
            <p>{education.degree}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
