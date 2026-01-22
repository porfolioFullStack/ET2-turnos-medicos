export function homeView(state) {
  if (state.ui?.loading) {
    return `
      <section class="panel">
        <h2>Cargando aplicacion</h2>
        <p class="meta">Preparando datos iniciales.</p>
      </section>
    `;
  }

  return `
    <section class="panel">
      <h2>Bienvenido a la plataforma</h2>
      <p>Esta SPA organiza turnos medicos por especialidad, especialistas y roles.</p>
      <div class="card-grid">
        <article class="card">
          <h3>Especialidades</h3>
          <p class="meta">Explora areas medicas y encuentra especialistas.</p>
          <a href="#/specialties">Ver especialidades</a>
        </article>
        <article class="card">
          <h3>Nuevo turno</h3>
          <p class="meta">Simula la solicitud de un turno.</p>
          <a href="#/appointments/new">Solicitar turno</a>
        </article>
        <article class="card">
          <h3>Panel</h3>
          <p class="meta">Vista contextual segun rol activo.</p>
          <a href="#/dashboard">Ir al panel</a>
        </article>
      </div>
    </section>
  `;
}
