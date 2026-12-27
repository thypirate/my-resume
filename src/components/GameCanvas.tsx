import { Application } from "pixi.js";
import { start } from "../game/engine";
import type { Story } from "../data/projects";

export function mount(host: HTMLElement, story: Story | undefined, fail: () => void) {
  const app = new Application({
    resizeTo: host,
    autoDensity: true,
    resolution: Math.min(devicePixelRatio || 1, 2),
    backgroundColor: "#1e3a0e",
  });
  const canvas = app.view as HTMLCanvasElement;
  let stop: (() => void) | undefined;
  const destroy = () => {
    canvas.removeEventListener("webglcontextlost", fail);
    try {
      stop?.();
      app.destroy(true, { children: true });
    } finally {
      canvas.remove();
    }
  };
  try {
    host.appendChild(canvas);
    canvas.addEventListener("webglcontextlost", fail);
    stop = start(app,canvas,story);
    app.render();
    return destroy;
  } catch (error) {
    destroy();
    throw error;
  }
}
