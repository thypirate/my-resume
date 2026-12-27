import { experience } from '../data/experience';

export function ExperienceView() {
  return (
    <section aria-label="Work experience">
      <h2 className="overlay-title">Work Experience</h2>
      <div className="timeline">
        {experience.map((job) => (
          <article key={`${job.company}-${job.period}`} className="timeline-item">
            <div className="timeline-meta">
              <span className="timeline-period">{job.period}</span>
            </div>
            <div className="timeline-content">
              <h3 className="timeline-role">{job.role}</h3>
              <p className="timeline-company">{job.company}{job.location && " · " + job.location}</p>
              <ul className="timeline-desc">
                {job.highlights.map(item => <li key={item}>{item}</li>)}
              </ul>
              <details>
                <summary>Technologies used</summary>
                <ul className="tag-list">
                  {job.tech.map(t => <li key={t} className="tag">{t}</li>)}
                </ul>
              </details>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
