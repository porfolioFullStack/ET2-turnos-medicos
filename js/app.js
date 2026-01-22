import { initRouter } from './router.js';
import { routes } from './routes.js';
import { initStore, setState, getState, subscribe } from './store.js';
import { loadInitialData } from './services/dataService.js';

const appEl = document.getElementById('app');

let currentRoute = null;
let currentParams = {};

function render(route, params = {}) {
  currentRoute = route;
  currentParams = params;
  const state = getState();
  appEl.innerHTML = route.view(state, params);
}

function renderCurrent() {
  if (currentRoute) {
    render(currentRoute, currentParams);
  }
}

initStore({
  role: 'patient',
  specialties: [],
  specialists: [],
  appointments: [],
  ui: { loading: true }
});

subscribe(renderCurrent);
initRouter(routes, render);

loadInitialData()
  .then((data) => {
    setState({ ...data, ui: { loading: false } });
  })
  .catch(() => {
    setState({ ui: { loading: false, error: 'Unable to load data.' } });
  });
