// Views for America by the Numbers. Every chart is inline SVG drawn from data.js,
// so the site works with no network and no library.

import {
  nation, populationHistory, gdpHistory, unemploymentHistory, incomeHistory,
  lifeExpectancyHistory, ageStructure, gdpBySector, education, states, health,
  fmtPop, fmtMoney,
} from './data.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// A vertical bar chart. values: [{label, value}], valueLabel formats the top number.
export function barChart(values, { height = 220, format = (v) => v, color = '#1d4ed8' } = {}) {
  const W = 640, H = height, padL = 46, padB = 28, padT = 26;
  const max = Math.max(...values.map((v) => v.value));
  const bw = (W - padL - 12) / values.length;
  const barW = Math.min(44, bw * 0.62);
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart" class="chart">`;
  s += `<line x1="${padL}" y1="${H - padB}" x2="${W - 6}" y2="${H - padB}" stroke="#cbd5e1" stroke-width="1"/>`;
  s += `<line x1="${padL}" y1="8" x2="${padL}" y2="${H - padB}" stroke="#cbd5e1" stroke-width="1"/>`;
  values.forEach((v, i) => {
    const h = Math.max(2, ((H - padB - padT) * v.value) / max);
    const x = padL + i * bw + (bw - barW) / 2;
    const y = H - padB - h;
    s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${color}"/>`;
    s += `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="12" fill="#0f172a" font-weight="600">${esc(format(v.value))}</text>`;
    s += `<text x="${(x + barW / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="12" fill="#475569">${esc(v.label)}</text>`;
  });
  s += '</svg>';
  return s;
}

// A line chart. points: [{label, value}].
export function lineChart(points, { height = 220, format = (v) => v, color = '#0e7490' } = {}) {
  const W = 640, H = height, padL = 52, padB = 28, padT = 26, padR = 14;
  const max = Math.max(...points.map((p) => p.value));
  const min = Math.min(0, ...points.map((p) => p.value));
  const span = max - min || 1;
  const xs = (i) => padL + (i * (W - padL - padR)) / (points.length - 1);
  const ys = (v) => padT + ((max - v) / span) * (H - padB - padT);
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart" class="chart">`;
  s += `<line x1="${padL}" y1="${H - padB}" x2="${W - 6}" y2="${H - padB}" stroke="#cbd5e1" stroke-width="1"/>`;
  s += `<line x1="${padL}" y1="8" x2="${padL}" y2="${H - padB}" stroke="#cbd5e1" stroke-width="1"/>`;
  const d = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${xs(i).toFixed(1)},${ys(p.value).toFixed(1)}`).join(' ');
  s += `<path d="${d}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  points.forEach((p, i) => {
    s += `<circle cx="${xs(i).toFixed(1)}" cy="${ys(p.value).toFixed(1)}" r="3.5" fill="#fff" stroke="${color}" stroke-width="2"/>`;
    s += `<text x="${xs(i).toFixed(1)}" y="${(ys(p.value) - 10).toFixed(1)}" text-anchor="middle" font-size="12" fill="#0f172a" font-weight="600">${esc(format(p.value))}</text>`;
    s += `<text x="${xs(i).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="12" fill="#475569">${esc(p.label)}</text>`;
  });
  s += '</svg>';
  return s;
}

// Horizontal bars for shares (age structure, sectors, education).
export function shareBars(rows, { format = (v) => v + '%' } = {}) {
  let s = '<div class="shares">';
  for (const r of rows) {
    s += `<div class="share-row"><div class="share-label">${esc(r.label)}</div><div class="share-track"><div class="share-fill" style="width:${r.value}%"></div></div><div class="share-value">${esc(format(r.value))}</div></div>`;
  }
  s += '</div>';
  return s;
}

function statCard(label, value, note) {
  return `<div class="card"><div class="card-label">${esc(label)}</div><div class="card-value">${esc(value)}</div><div class="card-note">${esc(note)}</div></div>`;
}

function sourceLine(text) {
  return `<p class="source">Source: ${esc(text)}</p>`;
}

export function viewOverview() {
  const density = Math.round(nation.population.value / nation.landAreaSqMi);
  return `
  <section class="hero">
    <h1>America by the Numbers</h1>
    <p class="lede">The United States in figures: how many people live here, what the economy
    produces, what households earn, and how long people live — drawn from the Census
    Bureau, the Bureau of Economic Analysis, the Bureau of Labor Statistics and the CDC.</p>
  </section>
  <section class="grid">
    ${statCard('Population', fmtPop(nation.population.value), 'Census Bureau estimate, July 1, 2024')}
    ${statCard('GDP', '$' + nation.gdp.value + ' trillion', 'Bureau of Economic Analysis, 2024')}
    ${statCard('GDP per person', fmtMoney(nation.gdpPerCapita.value), '2024')}
    ${statCard('Median household income', fmtMoney(nation.medianHouseholdIncome.value), 'Census Bureau, 2023')}
    ${statCard('Unemployment', nation.unemployment.value.toFixed(1) + '%', 'Bureau of Labor Statistics, 2024 average')}
    ${statCard('Life expectancy', nation.lifeExpectancy.value + ' years', 'CDC, 2023')}
  </section>
  <section class="panel">
    <h2>Population, 1950–2024</h2>
    <p>The population more than doubled in seventy-four years, from 151 million to 340 million.</p>
    ${barChart(populationHistory.map((p) => ({ label: String(p.year), value: p.pop })), { format: (v) => v.toFixed(1) + 'M', color: '#1d4ed8' })}
    ${sourceLine('U.S. Census Bureau, decennial censuses and July 1, 2024 population estimate.')}
  </section>
  <section class="panel">
    <h2>GDP, 1970–2024</h2>
    <p>Nominal gross domestic product grew from about $1 trillion in 1970 to $29.7 trillion in 2024.</p>
    ${lineChart(gdpHistory.map((p) => ({ label: String(p.year), value: p.gdp })), { format: (v) => '$' + v.toFixed(1) + 'T', color: '#0e7490' })}
    ${sourceLine('Bureau of Economic Analysis, nominal GDP.')}
  </section>
  <section class="panel">
    <h2>Where to look next</h2>
    <div class="links">
      <a href="#/population">Population by state and age &rarr;</a>
      <a href="#/economy">The economy: sectors, jobs and income &rarr;</a>
      <a href="#/states">Compare the ten largest states &rarr;</a>
      <a href="#/health">Health and education &rarr;</a>
    </div>
    <p class="fine">Land area ${nation.landAreaSqMi.toLocaleString('en-US')} square miles; about ${density} people per square mile. Poverty rate ${nation.povertyRate.value}% (2023).</p>
  </section>`;
}

export function viewPopulation() {
  return `
  <section class="hero"><h1>Population</h1>
  <p class="lede">340.1 million people on July 1, 2024. The ten largest states hold just over half of them.</p></section>
  <section class="panel"><h2>Population by state — ten largest</h2>
    <table class="data"><thead><tr><th>State</th><th>Population</th><th>Share of the U.S.</th></tr></thead><tbody>
    ${states.map((s) => `<tr><td><a href="#/states/${s.slug}">${esc(s.name)}</a></td><td>${fmtPop(s.pop)}</td><td>${((s.pop / nation.population.value) * 100).toFixed(1)}%</td></tr>`).join('')}
    </tbody></table>
    ${sourceLine('U.S. Census Bureau, July 1, 2024 population estimates.')}
  </section>
  <section class="panel"><h2>Age structure</h2>
    <p>About one person in five is under 18; about one in six is 65 or over.</p>
    ${shareBars(ageStructure.map((a) => ({ label: a.group, value: a.share })))}
    ${sourceLine('U.S. Census Bureau, 2024.')}
  </section>
  <section class="panel"><h2>Growth since 1950</h2>
    ${lineChart(populationHistory.map((p) => ({ label: String(p.year), value: p.pop })), { format: (v) => v.toFixed(0) + 'M', color: '#1d4ed8' })}
    ${sourceLine('U.S. Census Bureau, decennial censuses and 2024 estimate.')}
  </section>`;
}

export function viewEconomy() {
  return `
  <section class="hero"><h1>The economy</h1>
  <p class="lede">A $29.7 trillion economy in 2024, the largest in the world. Services produce about
  three-quarters of it; manufacturing about a tenth.</p></section>
  <section class="grid">
    ${statCard('GDP', '$29.72 trillion', 'Bureau of Economic Analysis, 2024')}
    ${statCard('GDP per person', '$87,385', '2024')}
    ${statCard('Median household income', '$80,610', 'Census Bureau, 2023')}
    ${statCard('Unemployment', '4.0%', 'Bureau of Labor Statistics, 2024 average')}
  </section>
  <section class="panel"><h2>GDP by sector</h2>
    ${shareBars(gdpBySector.map((g) => ({ label: g.sector, value: g.share })))}
    ${sourceLine('Bureau of Economic Analysis, 2024, share of GDP.')}
  </section>
  <section class="panel"><h2>Unemployment, 2000–2024</h2>
    <p>Annual average. It peaked at 9.6% in 2010, after the financial crisis, and again at 8.1% in 2020.</p>
    ${barChart(unemploymentHistory.map((u) => ({ label: String(u.year), value: u.rate })), { format: (v) => v.toFixed(1) + '%', color: '#b45309' })}
    ${sourceLine('Bureau of Labor Statistics, annual averages.')}
  </section>
  <section class="panel"><h2>Median household income</h2>
    <p>Nominal dollars. It rose from $41,990 in 2000 to $80,610 in 2023.</p>
    ${barChart(incomeHistory.map((x) => ({ label: String(x.year), value: x.income })), { format: (v) => '$' + Math.round(v / 1000) + 'k', color: '#15803d' })}
    ${sourceLine('U.S. Census Bureau.')}
  </section>`;
}

export function viewStates() {
  return `
  <section class="hero"><h1>The ten largest states</h1>
  <p class="lede">California alone has more people than Canada. Pick a state to see its population,
  output, income and jobs.</p></section>
  <section class="panel"><h2>Compare</h2>
    <table class="data"><thead><tr><th>State</th><th>Population</th><th>GDP</th><th>Median household income</th><th>Unemployment</th></tr></thead><tbody>
    ${states.map((s) => `<tr><td><a href="#/states/${s.slug}">${esc(s.name)}</a></td><td>${fmtPop(s.pop)}</td><td>$${s.gdp.toFixed(2)}T</td><td>${fmtMoney(s.income)}</td><td>${s.unemployment.toFixed(1)}%</td></tr>`).join('')}
    </tbody></table>
    ${sourceLine('Population: Census Bureau, July 1, 2024. GDP: Bureau of Economic Analysis, 2024. Income: Census Bureau, 2023. Unemployment: Bureau of Labor Statistics, 2024 average.')}
  </section>
  <section class="panel"><h2>Population of the ten largest</h2>
    ${barChart(states.map((s) => ({ label: s.abbr, value: s.pop / 1e6 })), { format: (v) => v.toFixed(1) + 'M', color: '#1d4ed8' })}
  </section>`;
}

export function viewState(slug) {
  const s = states.find((x) => x.slug === slug);
  if (!s) return `<section class="hero"><h1>State not found</h1><p class="lede"><a href="#/states">Back to the ten largest states</a>.</p></section>`;
  const share = ((s.pop / nation.population.value) * 100).toFixed(1);
  const gdpPerPerson = Math.round((s.gdp * 1e12) / s.pop);
  return `
  <section class="hero"><h1>${esc(s.name)}</h1>
  <p class="lede">Capital ${esc(s.capital)}; largest city ${esc(s.largestCity)}. ${share}% of the U.S. population lives here.</p></section>
  <section class="grid">
    ${statCard('Population', fmtPop(s.pop), 'Census Bureau, July 1, 2024')}
    ${statCard('GDP', '$' + s.gdp.toFixed(2) + ' trillion', 'Bureau of Economic Analysis, 2024')}
    ${statCard('GDP per person', fmtMoney(gdpPerPerson), '2024')}
    ${statCard('Median household income', fmtMoney(s.income), 'Census Bureau, 2023')}
    ${statCard('Unemployment', s.unemployment.toFixed(1) + '%', 'Bureau of Labor Statistics, 2024 average')}
  </section>
  <section class="panel"><h2>${esc(s.name)} against the other nine</h2>
    ${barChart(states.map((x) => ({ label: x.abbr, value: x.pop / 1e6 })), { format: (v) => v.toFixed(1) + 'M', color: '#1d4ed8' })}
    <p><a href="#/states">&larr; Back to all ten states</a> &nbsp;·&nbsp; <a href="#/population">Population</a> &nbsp;·&nbsp; <a href="#/economy">Economy</a></p>
  </section>`;
}

export function viewHealth() {
  return `
  <section class="hero"><h1>Health and education</h1>
  <p class="lede">People live 78.4 years on average. Nearly nine in ten adults finished high school;
  more than one in three holds a bachelor's degree.</p></section>
  <section class="grid">
    ${statCard('Life expectancy', health.lifeExpectancy + ' years', 'CDC, 2023')}
    ${statCard('Infant mortality', health.infantMortality + ' per 1,000 births', 'CDC, 2023')}
    ${statCard('Adults with obesity', health.adultObesity + '%', 'CDC')}
    ${statCard('Without health insurance', health.uninsured.toFixed(1) + '%', 'Census Bureau, 2023')}
  </section>
  <section class="panel"><h2>Life expectancy, 1970–2023</h2>
    <p>It rose for five decades, then slipped during the pandemic and has partly recovered.</p>
    ${lineChart(lifeExpectancyHistory.map((p) => ({ label: String(p.year), value: p.years })), { format: (v) => v.toFixed(1), color: '#be185d' })}
    ${sourceLine('CDC, National Center for Health Statistics.')}
  </section>
  <section class="panel"><h2>Education, adults 25 and over</h2>
    ${shareBars(education.map((e) => ({ label: e.level, value: e.share })))}
    ${sourceLine('U.S. Census Bureau, 2023.')}
  </section>`;
}
