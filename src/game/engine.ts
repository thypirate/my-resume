import { Container, type Application } from "pixi.js";
import { useStore } from "../store";
import { canWalk, nearby, centre, HUB, ZONES, WORLD_WIDTH, zoneWidth, zoneHeight } from "./zones";
import { buildWorld } from "./world";
import { Player } from "./player";
import type { Story } from "../data/projects";

const directions: Record<string, [number, number]> = {
  arrowup: [0,-1], w: [0,-1], arrowdown: [0,1], s: [0,1],
  arrowleft: [-1,0], a: [-1,0], arrowright: [1,0], d: [1,0],
};

export function start(app: Application, canvas: HTMLCanvasElement, story?: Story) {
  const scene = new Container();
  const compact = app.screen.width < 740;
  const {shapes, texture} = buildWorld(scene, compact);
  app.stage.addChild(scene);
  const projects = centre(ZONES.find(zone => zone.id === "projects")!, compact);
  const player = story
    ? new Player(projects.x, projects.y + 98, shapes)
    : new Player(HUB.x + HUB.w / 2, HUB.y + HUB.h + 12, shapes);

  let target: {x: number; y: number} | null = null;
  const keys = new Set<string>();
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const clear = () => { keys.clear(); target = null; };
  const cancel = new AbortController();
  const options = {signal: cancel.signal};
  window.addEventListener("blur", clear, options);
  window.addEventListener("keydown", e => {
    if (useStore.getState().activeZone || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.target instanceof HTMLSelectElement && e.key.startsWith("Arrow")) return;
    const key = e.key.toLowerCase();
    if (key === "e" && !e.repeat) {
      const {nearZone, openZone} = useStore.getState();
      if (nearZone) openZone(nearZone === "projects" && story ? story.id : nearZone);
    } else if (key === "escape") location.hash = "work";
    else if (Object.hasOwnProperty.call(directions,key)) {
      e.preventDefault();
      target = null;
      keys.add(key);
    }
  }, options);
  window.addEventListener("keyup", e => keys.delete(e.key.toLowerCase()), options);
  canvas.addEventListener("pointerdown", e => {
    if (useStore.getState().activeZone) return;
    canvas.parentElement?.focus();
    const rect = canvas.getBoundingClientRect();
    const point = scene.toLocal({x: e.clientX-rect.left, y: e.clientY-rect.top});
    const hit = ZONES.find(z => {
      const centreX = centre(z, compact).x;
      return Math.abs(point.x-centreX) <= (compact ? 85 : zoneWidth/2) &&
        point.y >= z.y && point.y <= z.y + zoneHeight;
    });
    if (hit) useStore.getState().openZone(hit.id);
    else if (canWalk(point.x,point.y,compact)) target = point;
  },options);
  const unsubscribe = useStore.subscribe(state => { if (state.activeZone) clear(); });
  let first = true;
  const update = () => {
    if (useStore.getState().activeZone) return;
    const dt = Math.min(app.ticker.deltaMS/1000,.05);
    const {x,y} = player;
    let dx=0, dy=0;
    for(const key of keys) {
      dx += directions[key][0];
      dy += directions[key][1];
    }
    if (target) { dx = target.x-x; dy = target.y-y; }
    const distance = Math.hypot(dx,dy);
    const step = Math.min(270*dt, target ? distance : Infinity) / (distance || 1);
    const mx = canWalk(x+dx*step,y,compact) ? dx*step : 0;
    const my = canWalk(x+mx,y+dy*step,compact) ? dy*step : 0;
    if ((!mx && !my) || distance < 1) target=null;
    if (first || mx || my) {
      player.move(mx,my);
      app.renderer.render(shapes, { renderTexture: texture, clear: true });
    }
    const nearZone = nearby(player.x,player.y,compact);
    if (useStore.getState().nearZone !== nearZone) useStore.setState({nearZone});

    // Keep the four pillars visible together when space permits.
    const {width,height} = app.screen;
    const scale = Math.max(.88, Math.min(width/1000, height/790));
    scene.scale.set(scale);
    const margin = Math.min(115, height / 4);
    // Pan only when the player approaches the edge of the visible map.
    const limit = (centre: number, position: number, viewport: number) =>
      Math.max(margin - position*scale,
        Math.min(viewport - margin - position*scale, viewport/2 - centre*scale));
    const cameraX = limit(WORLD_WIDTH/2, player.x, width);
    const cameraY = limit(430, player.y, height);
    const follow = first || motion.matches ? 1 : 1 - Math.exp(-12*dt);
    scene.x += (cameraX-scene.x)*follow;
    scene.y += (cameraY-scene.y)*follow;
    first = false;
  };
  app.ticker.add(update);
  update();
  return () => {
    cancel.abort();
    unsubscribe();
    app.ticker.remove(update);
    shapes.destroy({children:true});
    scene.destroy({children:true});
    texture.destroy(true);
  };
}
