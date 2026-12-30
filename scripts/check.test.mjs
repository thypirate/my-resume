import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { rates, difference } from "../src/data/comparison.ts";
import { access, members, datasets, dates } from "../src/data/access.ts";
import { projects, featured } from "../src/data/projects.ts";
import { profile } from "../src/data/profile.ts";
import { education } from "../src/data/education.ts";
import { skills, interests } from "../src/data/skills.ts";
import { experience } from "../src/data/experience.ts";
import { ZONES, nearby, canWalk, centre } from "../src/game/zones.ts";

test("compare like years, retaining zero and excluding missing values", () => {
  const [pt, es] = rates;
  assert.equal(difference(pt, es), "9.6");
  assert.equal(difference({...pt,rate:0}, es), "42.5");
  assert.equal(difference({...pt,year:2023}, es), null);
  assert.equal(difference(pt, {...es,rate:null}), null);
});

test("the dataspace demo refuses only what the terms refuse", () => {
  const refused = [];
  for (const m of members) for (const d of datasets) for (const t of dates)
    if (!access(m, d, t).allowed) refused.push([m, d, t]);
  assert.deepEqual(refused, [
    ["University", "Nest locations", "After 1 January 2030"],
    ["Tour company", "Nest locations", "Today"],
    ["Tour company", "Nest locations", "After 1 January 2030"],
  ]);
});

test("all four original pillars are reachable and solid", () => {
  assert.deepEqual(ZONES.map(z => z.id), ["experience","education","skills","projects"]);
  const queue = [[600,500]];
  const seen = new Set();
  for (const [x,y] of queue) {
    if (!canWalk(x,y) || seen.has(x + "," + y)) continue;
    seen.add(x + "," + y);
    queue.push([x+10,y],[x-10,y],[x,y+10],[x,y-10]);
  }
  for(const zone of ZONES) {
    const {x,y} = centre(zone);
    const entrance = Math.round((y+98)/10)*10;
    assert.ok(seen.has(x + "," + entrance), zone.name);
    assert.equal(nearby(x,entrance),zone.id);
    assert.equal(canWalk(x,y),false);
  }
  for (const zone of ZONES) {
    const {x,y} = centre(zone,true);
    assert.ok(Math.abs(x-600) < 160);
    assert.equal(nearby(x,y+98,true),zone.id);
    assert.equal(canWalk(x,y,true),false);
  }
  assert.equal(nearby(600,500),null);
  assert.equal(canWalk(0,0),false);
  assert.equal(new Set(featured.map(p => p.id)).size,4);
});

test("static CV and landing page remain usable without a renderer", () => {
  const index = readFileSync("index.html","utf8").split('id="root"')[0];
  assert.match(index,/href="resume.html"/);
  assert.match(index,/href="resume.pdf"/);
  assert.doesNotMatch(index,/<noscript>/);
  const html = readFileSync("public/resume.html","utf8");
  for (const p of projects) {
    assert.ok(html.includes(p.name));
    assert.ok(html.includes(p.description.replaceAll("&", "&amp;")), p.name);
    for (const tech of p.tech) assert.ok(html.includes(tech), tech);
    for (const [, url] of p.links) assert.ok(html.includes(url.replaceAll("&", "&amp;")));
  }
  assert.ok(html.includes(experience[0].role.replaceAll("&", "&amp;")));
  assert.equal(readFileSync("public/resume.pdf").subarray(0,5).toString(),"%PDF-");
});

test("the published résumé matches the shared career and contact data", () => {
  const html = readFileSync("public/resume.html", "utf8");
  const check = value => assert.ok(html.includes(value.replaceAll("&", "&amp;")), value);
  check(profile.title);
  check(profile.summary);
  check("mailto:" + profile.email);
  check(profile.location);
  assert.doesNotMatch(html, /tel:|\+351/);
  for (const job of experience) {
    [job.company, job.role, job.period, ...job.highlights, ...job.tech].forEach(check);
    if (job.location) check(job.location);
  }
  for (const ed of education) [ed.institution, ed.degree, ed.period, ed.location].forEach(check);
  for (const group of skills) [group.category, ...group.items].forEach(check);
  interests.forEach(check);
});
