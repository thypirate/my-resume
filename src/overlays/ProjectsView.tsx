import { useState } from "react";
import { featured, systems, more, github, type Project, type Story } from "../data/projects";
import { rates, difference } from "../data/comparison";
import { access, members, datasets, dates } from "../data/access";
import { useStore } from "../store";

function Records() {
  const [selected, select] = useState("Both");
  return <section className="demo">
    <h3><i>Asparagus squarrosus</i></h3>
    <div className="choices" aria-label="Show sources" role="group">
      {["Both", "Law", "Research"].map(key =>
        <button key={key} aria-pressed={selected === key} onClick={() => select(key)}>{key}</button>)}
    </div>
    <div aria-live="polite">
      {selected !== "Research" && <p><b>Decreto-Lei 8/2022 · p. 18</b><br/>Risco Baixo (LR) · Low risk</p>}
      {selected !== "Law" && <p><b>Romeiras et al. (2015) · p. 5</b><br/>NT · Near threatened</p>}
    </div>
  </section>;
}

function Comparison() {
  const [pair, setPair] = useState([0, 1]);
  const gap = difference(rates[pair[0]], rates[pair[1]]);
  return <section className="demo">
    <h3>Municipal waste recycled</h3>
    {pair.map((index, i) => {
      const row = rates[index];
      return <div key={i} className="metric">
        <select aria-label={i ? "Second country" : "First country"} value={index}
          onChange={e => setPair(pair.map((v, j) => i === j ? Number(e.target.value) : v))}>
          {rates.map((r, j) => <option key={r.country} value={j} disabled={pair[1-i] === j}>{r.country}</option>)}
        </select>
        <span>{row.year} · {row.rate === null ? "No data" : row.rate + "%"} {row.note}</span>
        {row.rate !== null && <div className="track"><div style={{width: row.rate + "%"}}/></div>}
      </div>;
    })}
    <b role="status">{gap === null ? "No comparable pair for this year" : gap + " percentage points apart"}</b>
    <small>Eurostat · CEI_WM011 · October 2026 extract</small>
  </section>;
}

function Vote() {
  const [pick, choose] = useState("");
  return <section className="demo">
    <h3>Practice round · scripted</h3>
    <p>Your word is <b>ocean</b>. Vote for the clue from the player who didn’t see it.</p>
    <div className="choices">{["Tide", "Reef", "Garden"].map(word =>
      <button key={word} disabled={!!pick} aria-pressed={pick === word} onClick={() => choose(word)}>{word}</button>)}</div>
    <div role="status">{pick && <p>{pick === "Garden" ? "You found Mr. White!" : "That player saw the word."} Garden was the outsider’s clue. In a full match, the caught player gets one chance to guess the word.</p>}</div>
    {pick && <button onClick={() => choose("")}>Reset vote</button>}
  </section>;
}

function Access() {
  const [pick, choose] = useState<string[]>([members[0], datasets[1], dates[0]]);
  const result = access(pick[0], pick[1], pick[2]);
  return <section className="demo">
    <h3>Ask for the data</h3>
    {[members, datasets, dates].map((options, i) =>
      <div key={i} className="choices" aria-label={["Who asks", "Which data", "When"][i]} role="group">
        {options.map(option => <button key={option} aria-pressed={pick[i] === option}
          onClick={() => choose(pick.map((v, j) => i === j ? option : v))}>{option}</button>)}
      </div>)}
    <p role="status"><b>{result.allowed ? "Access granted" : "Access refused"}</b><br/>{result.reason}</p>
    <small>Simplified · same terms as the Python demo · invented locations</small>
  </section>;
}

const demos = { biodiv: Records, dataspace: Access, recycling: Comparison, white: Vote };

function Links({project}: {project: Project}) {
  if (!project.links.length) return null;
  return <div className="links">{project.links.map(([label, url]) =>
    <a key={url} href={url}>{label} ↗</a>)}</div>;
}

export function CaseStudy({story}: {story: Story}) {
  const [copy, setCopy] = useState("Copy link");
  const Demo = demos[story.id];
  return <>
    <p className="eyebrow">{story.name}</p>
    <h2>{story.question}</h2>
    <p>{story.description}</p>
    <Demo/>
    <h3>Engineering decision</h3>
    <p>{story.decision}</p>
    <Links project={story}/>
    <div className="actions">
      {location.hash.startsWith("#world") ? <a href={"#" + story.id}>Open in portfolio →</a>
        : <a className="primary" href={"#world/" + story.id}>Find in game →</a>}
      <button onClick={async () => {
        const link = new URL("#" + story.id, location.href).href;
        try { await navigator.clipboard.writeText(link); setCopy("Copied"); }
        catch { setCopy(link); }
      }}>{copy}</button>
    </div>
  </>;
}

function ProjectList({items}: {items: Project[]}) {
  return items.map(project => <article key={project.id}>
    <h3>{project.name}</h3>
    <small>{project.tech.join(" · ")}</small>
    <p>{project.description}</p>
    <Links project={project}/>
  </article>);
}

export function ProjectsView({inGame = false}: {inGame?: boolean}) {
  const open = useStore(s => s.openZone);
  return <section id={inGame ? undefined : "work"}>
    <h2>Selected projects</h2>
    <div className="cards">
      {featured.map(p => <a key={p.id} href={"#" + p.id} className="card" onClick={e => {
        if (inGame) {
          e.preventDefault();
          open(p.id);
        }
      }}>
        <h3>{p.name} <span>↗</span></h3>
        <p>{p.question}</p>
        <small>{p.tech.join(" · ")}</small>
      </a>)}
    </div>
    <details>
      <summary>Five PlayStation ports and the tools behind them</summary>
      <ProjectList items={systems}/>
    </details>
    <details>
      <summary>More work and how this site works</summary>
      <ProjectList items={more}/>
      <a href={github + "?tab=repositories"}>Browse all repositories ↗</a>
    </details>
  </section>;
}
