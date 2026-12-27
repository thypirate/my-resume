import { interests, skills } from '../data/skills';

export function SkillsView() {
  return (
    <section aria-label="Skills">
      <h2 className="overlay-title">Skills</h2>
      <div className="skills-grid">
        {skills.map((group) => (
          <article key={group.category} className="skill-group">
            <h3 className="skill-category">{group.category}</h3>
            <ul className="tag-list" aria-label={`${group.category} skills`}>
              {group.items.map((item) => (
                <li key={item} className="tag tag--skill">
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <h2 className="interests">Interests</h2>
      <p>{interests.join(" · ")}</p>
    </section>
  );
}
