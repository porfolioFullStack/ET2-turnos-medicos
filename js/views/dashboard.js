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
  const stats = appointments.reduce(
    (acc, item) => {
      acc.total += 1;
      if (item.status === 'pendiente') {
        acc.pending += 1;
      } else if (item.status === 'confirmado') {
        acc.confirmed += 1;
      } else if (item.status === 'cancelado') {
        acc.canceled += 1;
      }
      return acc;
    },
    { total: 0, pending: 0, confirmed: 0, canceled: 0 }
  );

  return `
    <section class="panel">
      <h2>Panel general</h2>
      <p class="meta">Rol activo: ${state.role}</p>
      <div class="card-grid">
        <article class="card">
          <h3>Turnos activos</h3>
          <p class="meta">${stats.total} turnos registrados.</p>
        </article>
        <article class="card">
          <h3>Resumen de estados</h3>
          <p class="meta">Pendientes: ${stats.pending}</p>
          <p class="meta">Confirmados: ${stats.confirmed}</p>
          <p class="meta">Cancelados: ${stats.canceled}</p>
        </article>
        <article class="card">
          <h3>Acciones sugeridas</h3>
          <p class="meta">Confirma o reprograma turnos pendientes.</p>
        </article>
      </div>
    </section>
  `;
}
