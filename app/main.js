// Router for America by the Numbers. Hash routes:
//   #/                 overview
//   #/population       population
//   #/economy          economy
//   #/states           the ten largest states
//   #/states/<slug>    one state
//   #/health           health and education

import { viewOverview, viewPopulation, viewEconomy, viewStates, viewState, viewHealth } from './views.js';

const app = document.getElementById('app');
const nav = document.querySelectorAll('[data-route]');

function route() {
  const hash = location.hash || '#/';
  const parts = hash.replace(/^#\//, '').split('/').filter(Boolean);
  let html = '';
  let key = '/';
  if (parts.length === 0) { html = viewOverview(); key = '/'; }
  else if (parts[0] === 'population') { html = viewPopulation(); key = '/population'; }
  else if (parts[0] === 'economy') { html = viewEconomy(); key = '/economy'; }
  else if (parts[0] === 'states' && parts.length === 1) { html = viewStates(); key = '/states'; }
  else if (parts[0] === 'states' && parts.length === 2) { html = viewState(parts[1]); key = '/states'; }
  else if (parts[0] === 'health') { html = viewHealth(); key = '/health'; }
  else { html = viewOverview(); key = '/'; }
  app.innerHTML = html;
  nav.forEach((a) => a.classList.toggle('active', a.dataset.route === key));
  window.scrollTo(0, 0);
  document.title = {
    '/': 'America by the Numbers — U.S. national statistics',
    '/population': 'Population — America by the Numbers',
    '/economy': 'The economy — America by the Numbers',
    '/states': 'The ten largest states — America by the Numbers',
    '/health': 'Health and education — America by the Numbers',
  }[key] || 'America by the Numbers';
}

window.addEventListener('hashchange', route);
route();
