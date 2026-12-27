import { useEffect, useRef } from "react";
import { useStore } from "../store";
import { featured, github } from "../data/projects";
import { profile } from "../data/profile";
import { ZONES } from "../game/zones";
import { ExperienceView } from "../overlays/ExperienceView";
import { EducationView } from "../overlays/EducationView";
import { SkillsView } from "../overlays/SkillsView";
import { CaseStudy, ProjectsView } from "../overlays/ProjectsView";

export function Contact() {
  return (
    <section>
      <h2>Contact</h2>
      <div className="links">
        <span>{profile.location}</span>
        <a href={"mailto:" + profile.email}>{profile.email}</a>
        <a href={github}>github.com/thypirate ↗</a>
      </div>
    </section>
  );
}

export function ZoneOverlay({close}: {close: () => void}) {
  const id = useStore(s => s.activeZone);
  const ref = useRef<HTMLDialogElement>(null);
  const story = featured.find(p => p.id === id);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !id) return;
    const previous = document.activeElement;
    dialog.showModal();
    dialog.scrollTop = 0;
    return () => {
      dialog.close();
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus({preventScroll: true});
    };
  }, [id]);
  if (!id) return null;
  return <dialog ref={ref} aria-label={story?.name ?? ZONES.find(z => z.id === id)?.name}
    onCancel={e => { e.preventDefault(); close(); }}
    onClick={e => { if (e.target === e.currentTarget) close(); }}>
    <div className="sheet">
      <button className="close" aria-label="Close" onClick={close}>×</button>
      {story && <CaseStudy key={id} story={story}/>}
      {id === "projects" && <ProjectsView inGame/>}
      {id === "experience" && <ExperienceView/>}
      {id === "education" && <EducationView/>}
      {id === "skills" && <SkillsView/>}
    </div>
  </dialog>;
}
