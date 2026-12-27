# Ricardo Barros · Interactive résumé

[Read the portfolio](https://thypirate.github.io/my-resume/) · [Play the résumé](https://thypirate.github.io/my-resume/#world) · [HTML résumé](https://thypirate.github.io/my-resume/resume.html) · [PDF](https://thypirate.github.io/my-resume/resume.pdf)

Open a project to trace a plant to two publications, compare municipal recycling rates or cast a practice vote. Share a project directly with `#biodiv`, `#recycling` or `#white`.

The game keeps the original PixiJS hub, glowing player and four pillars. The game draws the original shapes at quarter resolution and scales them with nearest-neighbour filtering. Labels stay sharp. Walk with WASD or the arrow keys. Press E at a pillar or tap it directly. The Jump to menu opens every section and project demo. Escape closes a panel or leaves the game. If WebGL fails, the portfolio and CV links remain available.

## Develop locally

Use Node 24 or newer. The CV generator needs Chrome or Chromium. Set `CHROME` to the executable if the script cannot find it.

```sh
npm ci
npm run dev
```

Open the URL Vite prints with the `/my-resume/` base path.

## Check changes

React panels and the CV share `src/data/`. After editing it, regenerate both public files and check the production build.

```sh
npm run resume
npm test
npm run build
npm run preview
```

Check the preview with JavaScript off, WebGL blocked and reduced motion enabled. Try keyboard and touch navigation, Back, dialog focus and repeated retries. The first page should load without the game bundle.

The comparison uses a fixed [Eurostat CEI_WM011 extract](https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/cei_wm011?lang=EN&time=2024&geo=PT&geo=ES&geo=LU&geo=FR&geo=DE&geo=LI). Keep the year, flags and missing values when refreshing it. The plant example links to the [Nôs Biodiv checklist](https://nosbiodiv.cv/?q=Asparagus%20squarrosus).

## License

MIT
