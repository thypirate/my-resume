import { useStore } from "../store";
import { ZONES } from "../game/zones";
import { featured, type Story } from "../data/projects";

export function HUD({story}: {story?: Story}) {
  const {nearZone, openZone} = useStore();
  const zone = ZONES.find(z => z.id === nearZone);
  const target = nearZone === "projects" && story ? story : zone;
  return <div className="hud">
    <div className="toolbar">
      <a href="#work">← Portfolio</a>
      <select aria-label="Open a section" value="" onChange={e => {
        const panel = [...ZONES, ...featured].find(p => p.id === e.target.value);
        if (panel) openZone(panel.id);
      }}>
        <option value="" disabled>Jump to…</option>
        <optgroup label="Sections">
          {ZONES.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
        </optgroup>
        <optgroup label="Demos">
          {featured.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
        </optgroup>
      </select>
    </div>
    <div className="prompt">
      {target && <button className="primary" onClick={() => openZone(target.id)}>
        Open {target.name} <kbd>E</kbd>
      </button>}
      <span>Tap a pillar or move with WASD / arrows</span>
    </div>
  </div>;
}
