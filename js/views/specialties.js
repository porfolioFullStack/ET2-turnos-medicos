import { getState, setState } from '../store.js';

function renderSpecialties(list) {
  if (!list.length) {
    return '<p class="meta">No hay especialidades cargadas.</p>';
  }
  return `
    <div class="card-grid">
      ${list
        .map(
          (item) => `
        <article class="card">
          <h3>${item.name}</h3>
          <p class="meta">${item.description}</p>
        </article>
      `
        )
        .join('')}
    </div>
  `;
}

function renderSpecialists(list) {
  if (!list.length) {
    return '<p class="meta">No hay especialistas disponibles.</p>';
  }
  return `
    <div class="card-grid">
      ${list
        .map(
          (item) => `
        <article class="card">
          <h3>${item.name}</h3>
          <p class="meta">${item.specialtyName}</p>
          <a href="#/specialists/${item.id}">Ver perfil</a>
        </article>
      `
        )
        .join('')}
    </div>
  `;
}

export function specialtiesView(state) {
  if (state.ui?.loading) {
    return `
      <section class="panel">
        <h2>Cargando especialidades</h2>
        <p class="meta">Un momento por favor.</p>
      </section>
    `;
  }

  const specialties = state.specialties || [];
  const selected = state.ui?.specialtyFilter || 'all';
  const nameFilter = state.ui?.nameFilter || '';
  const availabilityFilter = state.ui?.availabilityFilter || 'all';
  const specialists = (state.specialists || []).map((item) => {
    const specialty = specialties.find((spec) => spec.id === item.specialtyId);
    return {
      ...item,
      specialtyName: specialty ? specialty.name : 'Sin especialidad'
    };
  });
  const filteredBySpecialty =
    selected === 'all'
      ? specialists
      : specialists.filter((item) => item.specialtyId === selected);

  const loweredSearch = nameFilter.trim().toLowerCase();
  const filteredByName = loweredSearch
    ? filteredBySpecialty.filter((item) =>
        item.name.toLowerCase().includes(loweredSearch)
      )
    : filteredBySpecialty;

  const filteredSpecialists = filteredByName.filter((item) => {
    if (availabilityFilter === 'all') {
      return true;
    }
    if (availabilityFilter === 'today') {
      return item.availableDays?.includes(getTodayLabel());
    }
    if (availabilityFilter === 'week') {
      return (item.availableDays || []).length > 0;
    }
    if (availabilityFilter === 'agenda') {
      return (state.appointments || []).some(
        (appointment) => appointment.specialistId === item.id
      );
    }
    return true;
  });

  return `
    <section class="panel">
      <h2>Especialidades</h2>
      <p class="meta">Listado base para la navegacion funcional.</p>
      <div class="form-grid" style="max-width: 360px;">
        <label>
          Filtrar especialistas por especialidad
          <select id="specialty-filter">
            <option value="all"${selected === 'all' ? ' selected' : ''}>Todas</option>
            ${specialties
              .map(
                (spec) =>
                  `<option value="${spec.id}"${
                    selected === spec.id ? ' selected' : ''
                  }>${spec.name}</option>`
              )
              .join('')}
          </select>
        </label>
        <label>
          Buscar por nombre
          <input type="search" id="name-filter" placeholder="Ej: Lopez" value="${nameFilter}">
        </label>
        <label>
          Disponibilidad
          <select id="availability-filter">
            <option value="all"${availabilityFilter === 'all' ? ' selected' : ''}>Todas</option>
            <option value="today"${
              availabilityFilter === 'today' ? ' selected' : ''
            }>Disponible hoy</option>
            <option value="week"${
              availabilityFilter === 'week' ? ' selected' : ''
            }>Disponible esta semana</option>
            <option value="agenda"${
              availabilityFilter === 'agenda' ? ' selected' : ''
            }>Agenda cargada</option>
          </select>
        </label>
        <button type="button" id="specialty-filter-clear">Limpiar filtro</button>
      </div>
      ${renderSpecialties(specialties)}
    </section>
    <section class="panel" style="margin-top: 20px;">
      <h2>Especialistas destacados</h2>
      <p class="meta">Acceso rapido a perfiles individuales.</p>
      ${renderSpecialists(filteredSpecialists)}
    </section>
  `;
}

function getTodayLabel() {
  const labels = ['Dom', 'Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab'];
  return labels[new Date().getDay()];
}

function toQueryString(filters) {
  const params = new URLSearchParams();
  if (filters.specialtyFilter && filters.specialtyFilter !== 'all') {
    params.set('specialty', filters.specialtyFilter);
  }
  if (filters.nameFilter) {
    params.set('name', filters.nameFilter);
  }
  if (filters.availabilityFilter && filters.availabilityFilter !== 'all') {
    params.set('availability', filters.availabilityFilter);
  }
  const query = params.toString();
  return query ? `?${query}` : '';
}

function syncFiltersFromQuery(query) {
  const current = getState().ui || {};
  const nextFilters = {
    specialtyFilter: query.specialty || 'all',
    nameFilter: query.name || '',
    availabilityFilter: query.availability || 'all'
  };
  const hasChanges =
    current.specialtyFilter !== nextFilters.specialtyFilter ||
    current.nameFilter !== nextFilters.nameFilter ||
    current.availabilityFilter !== nextFilters.availabilityFilter;

  if (hasChanges) {
    setState({ ui: { ...current, ...nextFilters } });
  }
}

function updateHashFromState() {
  const current = getState().ui || {};
  const query = toQueryString(current);
  const nextHash = `#/specialties${query}`;
  if (location.hash !== nextHash) {
    location.hash = nextHash;
  }
}

export function mountSpecialtiesView(state, params) {
  const query = params?.query || {};
  syncFiltersFromQuery(query);

  const select = document.getElementById('specialty-filter');
  const clear = document.getElementById('specialty-filter-clear');
  const nameInput = document.getElementById('name-filter');
  const availabilitySelect = document.getElementById('availability-filter');

  if (select) {
    select.addEventListener('change', (event) => {
      const value = event.target.value || 'all';
      const current = getState().ui || {};
      setState({ ui: { ...current, specialtyFilter: value } });
      updateHashFromState();
    });
  }

  if (nameInput) {
    nameInput.addEventListener('input', (event) => {
      const value = event.target.value || '';
      const current = getState().ui || {};
      setState({ ui: { ...current, nameFilter: value } });
      updateHashFromState();
    });
  }

  if (availabilitySelect) {
    availabilitySelect.addEventListener('change', (event) => {
      const value = event.target.value || 'all';
      const current = getState().ui || {};
      setState({ ui: { ...current, availabilityFilter: value } });
      updateHashFromState();
    });
  }

  if (clear) {
    clear.addEventListener('click', () => {
      const current = getState().ui || {};
      setState({
        ui: {
          ...current,
          specialtyFilter: 'all',
          nameFilter: '',
          availabilityFilter: 'all'
        }
      });
      updateHashFromState();
    });
  }
}
