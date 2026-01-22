function normalize(path) {
  if (!path.startsWith('/')) {
    return `/${path}`;
  }
  return path;
}

function parseQuery(queryString) {
  const query = {};
  const params = new URLSearchParams(queryString);
  params.forEach((value, key) => {
    query[key] = value;
  });
  return query;
}

function splitHash(hash) {
  const [pathPart, queryPart = ''] = hash.split('?');
  return {
    path: normalize(pathPart || '/home'),
    query: parseQuery(queryPart)
  };
}

function compileRoute(path) {
  const paramNames = [];
  const pattern = path.replace(/\/:([^/]+)/g, (_, name) => {
    paramNames.push(name);
    return '/([^/]+)';
  });
  const regex = new RegExp(`^${pattern}$`);
  return { regex, paramNames };
}

function matchRoute(path, routes) {
  for (const route of routes) {
    if (route.path === '*') {
      continue;
    }
    const { regex, paramNames } = compileRoute(route.path);
    const match = path.match(regex);
    if (match) {
      const params = {};
      paramNames.forEach((name, index) => {
        params[name] = match[index + 1];
      });
      return { route, params };
    }
  }
  return null;
}

export function initRouter(routes, onNavigate) {
  function handleRoute() {
    const hash = location.hash.slice(1);
    const { path, query } = splitHash(hash || '/home');
    const matched = matchRoute(path, routes);
    const route = matched ? matched.route : routes.find((item) => item.path === '*');
    const params = matched ? matched.params : {};
    params.query = query;
    onNavigate(route, params);
  }

  window.addEventListener('hashchange', handleRoute);
  window.addEventListener('load', handleRoute);
  handleRoute();

  return {
    navigate(path) {
      location.hash = normalize(path);
    }
  };
}
