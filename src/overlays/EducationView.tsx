import { education } from '../data/education';

export function EducationView() {
  return (
    <section aria-label="Education">
      <h2>Education</h2>
      <div className="edu-list">
        {education.map(ed => (
          <article key={ed.institution}>
            <span className="edu-period">{ed.period} · {ed.location}</span>
            <h3>{ed.degree}</h3>
            <p>{ed.institution}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
