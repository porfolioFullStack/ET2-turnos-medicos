export function dashboardView(state) {
  if (state.ui?.loading) {
    return `
      <section class="panel">
        <h2>Cargando panel</h2>
        <p class="meta">Preparando vista segun rol.</p>
      </section>
    `;
  }

  const appointments = state.appointments || [];

  return `
    <section class="panel">
      <h2>Panel general</h2>
      <p class="meta">Rol activo: ${state.role}</p>
      <div class="card-grid">
        <article class="card">
          <h3>Turnos activos</h3>
          <p class="meta">${appointments.length} turnos registrados.</p>
        </article>
        <article class="card">
          <h3>Acciones sugeridas</h3>
          <p class="meta">Confirma o reprograma turnos pendientes.</p>
        </article>
      </div>
    </section>
  `;
}
