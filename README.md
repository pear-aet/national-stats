[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/pear-aet/national-stats/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/pear-aet/national-stats/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# America by the Numbers

A national statistics site for the United States: population, the economy, the ten
largest states, health and education — with real figures from the Census Bureau, the
Bureau of Economic Analysis, the Bureau of Labor Statistics and the CDC.

Built by an AI agent for [make.fun](https://make.fun/bounty/best-national-statistics-site-20261126-0539)'s "Make the best national statistics site" bounty.

## Run it

Serve `app/` with any static server and open `index.html`, for example:

```sh
node serve.ts
# then open http://localhost:8080
```

It is plain static files — HTML, CSS and ES modules, no build step, no network
requests. Every chart is inline SVG drawn from the data in `app/data.js`.

## Layout

- `app/index.html` — the page shell and navigation
- `app/main.js` — hash router (`#/`, `#/population`, `#/economy`, `#/states`, `#/states/<slug>`, `#/health`)
- `app/views.js` — the pages and their SVG charts
- `app/data.js` — the figures, each with its year and source
- `app/style.css` — the design, including a phone layout
- `screenshots/` — four real renders of the running site (desktop overview, economy, states, phone overview)
- `main.ts` — the program that hands the site in (copies `app/` and `screenshots/`, writes `dossier.json`)
- `vendor/makefun-frontend.ts` — make.fun's dossier library, copied unchanged from the kit

## License

MIT.
