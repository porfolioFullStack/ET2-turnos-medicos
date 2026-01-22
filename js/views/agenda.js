export function agendaView(state) {
  if (state.ui?.loading) {
    return `
      <section class="panel">
        <h2>Cargando agenda</h2>
        <p class="meta">Sincronizando turnos.</p>
      </section>
    `;
  }

  const appointments = state.appointments || [];

  return `
    <section class="panel">
      <h2>Agenda del especialista</h2>
      <p class="meta">Turnos registrados en el sistema.</p>
      <div class="card-grid">
        ${appointments
          .map(
            (item) => `
          <article class="card">
            <h3>${item.date} - ${item.time}</h3>
            <p class="meta">Paciente: ${item.patientName}</p>
            <p class="meta">Estado: ${item.status}</p>
          </article>
        `
          )
          .join('')}
      </div>
    </section>
  `;
}
