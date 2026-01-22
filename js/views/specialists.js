export function specialistProfileView(state, params) {
  if (state.ui?.loading) {
    return `
      <section class="panel">
        <h2>Cargando perfil</h2>
        <p class="meta">Buscando especialista seleccionado.</p>
      </section>
    `;
  }

  const specialists = state.specialists || [];
  const specialties = state.specialties || [];
  const specialist = specialists.find((item) => item.id === params.id);

  if (!specialist) {
    return `
      <section class="panel">
        <h2>Especialista no encontrado</h2>
        <p class="meta">El perfil solicitado no existe.</p>
        <a href="#/specialties">Volver a especialidades</a>
      </section>
    `;
  }

  const specialty = specialties.find((spec) => spec.id === specialist.specialtyId);

  return `
    <section class="panel">
      <h2>${specialist.name}</h2>
      <p class="meta">${specialty ? specialty.name : 'Sin especialidad'}</p>
      <p>${specialist.bio}</p>
      <h3>Disponibilidad</h3>
      <p class="meta">${specialist.availableDays.join(', ')}</p>
      <a href="#/appointments/new">Solicitar turno</a>
    </section>
  `;
}
