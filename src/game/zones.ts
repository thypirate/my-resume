import type { Story } from "../data/projects";

export type ZoneId = "experience" | "education" | "skills" | "projects";
export type Panel = ZoneId | Story["id"];

export const WORLD_WIDTH = 1200;
export const WORLD_HEIGHT = 920;
export const HUB = { x: 450, y: 330, w: 300, h: 160 };

export const ZONES = [
  { id: "experience", name: "Experience", color: "#f59e0b", x: 170, y: 120 },
  { id: "education", name: "Education", color: "#a5aaff", x: 730, y: 120 },
  { id: "skills", name: "Skills", color: "#34d399", x: 170, y: 535 },
  { id: "projects", name: "Projects", color: "#f472b6", x: 730, y: 535 },
] as const;

export const zoneWidth = 300;
export const zoneHeight = 210;

type Zone = (typeof ZONES)[number];

export function centre(zone: Zone, compact = false) {
  const x = zone.x + zoneWidth / 2;
  const offset = compact ? Math.sign(x - WORLD_WIDTH / 2) * 96 : x - WORLD_WIDTH / 2;
  return {x: WORLD_WIDTH / 2 + offset, y: zone.y + zoneHeight / 2};
}

export function canWalk(x: number, y: number, compact = false) {
  if (x < 20 || x > WORLD_WIDTH-20 || y < 20 || y > WORLD_HEIGHT-20) return false;
  return !ZONES.some(zone => {
    const p = centre(zone, compact);
    return Math.abs(x-p.x) < 33 && y > p.y-12 && y < p.y+69;
  });
}

export function nearby(x: number, y: number, compact = false) {
  return ZONES.find(zone => {
    const p = centre(zone, compact);
    return Math.hypot(x-p.x, y-p.y-24) <= (compact ? 92 : 136);
  })?.id ?? null;
}
