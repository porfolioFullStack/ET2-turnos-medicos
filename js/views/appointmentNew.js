export function appointmentNewView(state) {
  if (state.ui?.loading) {
    return `
      <section class="panel">
        <h2>Cargando formulario</h2>
        <p class="meta">Preparando datos de especialistas.</p>
      </section>
    `;
  }

  const specialists = state.specialists || [];

  return `
    <section class="panel">
      <h2>Solicitud de turno</h2>
      <p class="meta">Formulario base para la etapa de turnos.</p>
      <form class="form-grid">
        <label>
          Paciente
          <input type="text" name="patient" placeholder="Nombre y apellido">
        </label>
        <label>
          Especialista
          <select name="specialist">
            <option value="">Seleccionar especialista</option>
            ${specialists
              .map(
                (item) => `<option value="${item.id}">${item.name}</option>`
              )
              .join('')}
          </select>
        </label>
        <label>
          Fecha
          <input type="date" name="date">
        </label>
        <label>
          Horario
          <input type="time" name="time">
        </label>
        <label>
          Motivo
          <textarea name="reason" rows="3" placeholder="Motivo de consulta"></textarea>
        </label>
        <button type="button">Guardar solicitud</button>
      </form>
    </section>
  `;
}
