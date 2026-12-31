import { useEffect, useRef, useState } from "react";
import { useStore } from "./store";
import { HUD } from "./components/HUD";
import { Contact, ZoneOverlay } from "./components/ZoneOverlay";
import { experience } from "./data/experience";
import { profile } from "./data/profile";
import { featured } from "./data/projects";
import { ProjectsView } from "./overlays/ProjectsView";
import { SkillsView } from "./overlays/SkillsView";
import { EducationView } from "./overlays/EducationView";
import { ExperienceView } from "./overlays/ExperienceView";

function Portfolio() {
  const latest = experience[0];
  return <main>
    <section className="hero">
      <div>
        <p className="eyebrow">{profile.title} · {profile.location}</p>
        <h1>Ricardo<br/>Barros<span>.</span></h1>
        <p className="intro">{profile.summary}</p>
        <div className="actions">
          <a className="primary" href="#world">Play my résumé →</a>
          <a href="resume.html">Read résumé ↗</a>
        </div>
      </div>
      <a className="game-preview" href="#world" aria-label="Play the interactive résumé">
        <img src="game.png" width="880" height="650"
          alt="The original four pillars around the glowing player in the résumé game" />
      </a>
    </section>
    <aside><b>Most recent role</b><span>{latest.role} at {latest.company}</span><small>{latest.period}</small></aside>
    <ProjectsView/>
    <div id="experience"><ExperienceView/></div>
    <div className="credentials"><EducationView/><SkillsView/></div>
    <div id="contact"><Contact/></div>
  </main>;
}

export default function App() {
  const [route, setRoute] = useState(location.hash);
  const [compact, setCompact] = useState(() => matchMedia("(max-width: 739px)").matches);
  const host = useRef<HTMLDivElement>(null);
  const mode = useStore(s => s.mode);
  const playing = mode === "playing";
  const game = /^#world(?:\/|$)/.test(route);
  const mappedStory = featured.find(p => route === "#world/" + p.id);
  const story = featured.find(p => route === "#" + p.id);

  useEffect(() => {
    const change = () => setRoute(location.hash);
    window.addEventListener("hashchange", change);
    const layout = matchMedia("(max-width: 739px)");
    const resize = () => setCompact(layout.matches);
    layout.addEventListener("change", resize);
    return () => {
      window.removeEventListener("hashchange", change);
      layout.removeEventListener("change", resize);
    };
  }, []);

  useEffect(() => {
    useStore.setState({activeZone: story?.id ?? null, nearZone: null, mode: game ? "loading" : "reading"});
    if (!game) {
      const frame = requestAnimationFrame(() => {
        const target = document.getElementById(route.slice(1));
        if (target) target.scrollIntoView();
        else if (!story) window.scrollTo(0, 0);
      });
      return () => cancelAnimationFrame(frame);
    }
    let disposed = false;
    let destroy: (() => void) | undefined;
    const stop = () => {
      disposed = true;
      window.clearTimeout(timer);
      const cleanup = destroy;
      destroy = undefined;
      cleanup?.();
    };
    const fail = (reason: unknown) => {
      if (disposed) return;
      console.error("Game unavailable:", reason);
      useStore.setState({mode: "failed", activeZone: null});
      stop();
    };
    const timer = window.setTimeout(() => fail("not loaded after 10 seconds"), 10000);
    import("./components/GameCanvas").then(({mount}) => {
      if (disposed || !host.current) return;
      destroy = mount(host.current, mappedStory, () => fail("WebGL context lost"));
      window.clearTimeout(timer);
      useStore.setState({mode: "playing"});

    }).catch(fail);
    return stop;
  }, [game, mappedStory, route, story, compact]);

  useEffect(() => {
    if (playing) host.current?.focus({preventScroll: true});
  }, [playing]);

  return <>
    <div hidden={playing}><Portfolio/></div>
    {game && <div className="world" style={{visibility: playing ? "visible" : "hidden"}}>
      <div className="canvas" ref={host} tabIndex={-1} aria-label="Portfolio game"/>
      {playing && <HUD story={mappedStory}/>}
    </div>}
    {game && !playing && <div className="notice" role="status">
      {/* PixiJS caches a failed WebGL check, so only a page reload can recover. */}
      {mode === "failed" ? <>Game unavailable. <button onClick={() => location.reload()}>Retry</button></> : "Loading game…"}
      <a href="resume.html">Read résumé</a><a href="#home">Close</a>
    </div>}
    <ZoneOverlay close={() => {
      if (story) {
        history.replaceState(null, "", "#work");
        setRoute("#work");
      }
      useStore.getState().closeOverlay();
    }}/>
  </>;
}
