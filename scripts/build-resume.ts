// Builds the plain résumé (public/resume.html + public/resume.pdf) from src/data,
// so the game and the PDF never disagree. Run with `npm run resume` (Node >= 23.6,
// which runs TypeScript directly) after editing anything in src/data.
import { execFileSync } from "node:child_process";
import { existsSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { education } from "../src/data/education.ts";
import { experience } from "../src/data/experience.ts";
import { projects, github } from "../src/data/projects.ts";
import { profile } from "../src/data/profile.ts";
import { interests, skills } from "../src/data/skills.ts";

const SITE = "https://thypirate.github.io/my-resume/";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const link = (href: string, text = href.replace(/^https?:\/\//, "").replace(/\/$/, "")) =>
  `<a href="${esc(href)}">${esc(text)}</a>`;

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Ricardo Barros — Résumé</title>
<style>
  body { font: 11pt/1.45 system-ui, sans-serif; color: #172f36; max-width: 780px; margin: 24px auto; padding: 0 16px; }
  h1, h3, ul { margin: 0; }
  h1 { font-size: 21pt; line-height: 1.15; }
  h2 { font-size: 11pt; text-transform: uppercase; letter-spacing: .07em; color: #00645d; border-bottom: 1px solid #aac3bf; padding-bottom: 3px; margin: 18px 0 9px; break-after: avoid; }
  h3 { font-size: 11pt; }
  p { margin: 3px 0; }
  a { color: #005562; text-underline-offset: 2px; }
  .meta, .tech { color: #42565a; }
  .tech { font-size: 9.5pt; }
  .entry { margin-bottom: 13px; break-inside: avoid; }
  .row { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 0 10px; }
  ul { padding-left: 18px; }
  .skills { padding: 0; list-style: none; }
  .skills li { margin-bottom: 3px; }
  .project h3 { display: inline; }
  .project .tech { overflow-wrap: anywhere; }
  @page { size: A4; margin: 14mm 15mm; }
  @media print {
    body { margin: 0; padding: 0; font: 10pt/1.32 Arial, sans-serif; }
    h2 { margin: 13px 0 7px; }
    .entry { margin-bottom: 10px; }
    .tech { font-size: 9pt; }
    .entry li { margin-bottom: 2px; }
    .project { margin-bottom: 7px; }
    .project p { margin: 1px 0; }
    #education { break-before: page; margin-top: 0; }
  }
</style>
</head>
<body>
<header>
  <h1>Ricardo Barros</h1>
  <p><strong>${esc(profile.title)}</strong> · ${esc(profile.location)}</p>
  <p>${link("mailto:" + profile.email, profile.email)} · ${link(github)} · ${link(SITE, "Interactive résumé")}</p>
  <p>${esc(profile.summary)}</p>
</header>
<h2>Work experience</h2>
${experience.map(e => `<article class="entry">
  <div class="row"><h3>${esc(e.role)} — ${esc(e.company)}</h3><strong>${esc(e.period)}</strong></div>
${e.location ? `<p class="meta">${esc(e.location)}</p>` : ""}
  <ul>${e.highlights.map(item => "<li>" + esc(item) + "</li>").join("")}</ul>
  <p class="tech">${esc(e.tech.join(", "))}</p>
</article>`).join("\n")}

<h2>Interests</h2>
<p>${esc(interests.join(" · "))}</p>

<h2 id="education">Education</h2>
${education.map(e => `<article class="entry">
  <div class="row"><h3>${esc(e.degree)}</h3><strong>${esc(e.period)}</strong></div>
  <p class="meta">${esc(e.institution)} · ${esc(e.location)}</p>
</article>`).join("\n")}

<h2>Skills</h2>
<ul class="skills">
${skills.map(g => `  <li><strong>${esc(g.category)}</strong> · ${esc(g.items.join(", "))}</li>`).join("\n")}
</ul>

<h2>Selected projects</h2>
${projects.map(p => `<article class="entry project">
  <h3>${esc(p.name)}</h3>
  <span class="tech">· ${esc(p.tech.join(", "))}${p.links.map(([label, url]) => " · " + link(url, label)).join("")}</span>
  <p>${esc(p.description)}</p>
</article>`).join("\n")}

</body>
</html>
`;

const htmlPath = fileURLToPath(new URL("../public/resume.html", import.meta.url));
const pdfPath = fileURLToPath(new URL("../public/resume.pdf", import.meta.url));
writeFileSync(htmlPath, html);
console.log(`wrote ${htmlPath}`);

const chrome =
  process.env.CHROME ??
  ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium"].find(
    existsSync,
  );
if (!chrome) {
  console.error("No Chrome found for the PDF; set CHROME=/path/to/chrome.");
  process.exit(1);
}
execFileSync(chrome, [
  "--headless",
  "--disable-gpu",
  "--no-pdf-header-footer",
  `--print-to-pdf=${pdfPath}`,
  `file://${htmlPath}`,
], { stdio: "ignore" });
console.log(`wrote ${pdfPath}`);
