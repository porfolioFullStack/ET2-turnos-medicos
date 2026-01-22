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
  const specialists = (state.specialists || []).map((item) => {
    const specialty = specialties.find((spec) => spec.id === item.specialtyId);
    return {
      ...item,
      specialtyName: specialty ? specialty.name : 'Sin especialidad'
    };
  });

  return `
    <section class="panel">
      <h2>Especialidades</h2>
      <p class="meta">Listado base para la navegacion funcional.</p>
      ${renderSpecialties(specialties)}
    </section>
    <section class="panel" style="margin-top: 20px;">
      <h2>Especialistas destacados</h2>
      <p class="meta">Acceso rapido a perfiles individuales.</p>
      ${renderSpecialists(specialists)}
    </section>
  `;
}
