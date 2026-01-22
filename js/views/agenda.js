import { getState, setState } from '../store.js';
import { updateAppointmentStatus } from '../services/appointmentService.js';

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
  const specialists = state.specialists || [];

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
            <p class="meta">Especialista: ${getSpecialistName(specialists, item.specialistId)}</p>
            <p class="meta">Estado: ${item.status}</p>
            <div>
              <button type="button" data-action="confirm" data-id="${item.id}">Confirmar</button>
              <button type="button" data-action="cancel" data-id="${item.id}">Cancelar</button>
            </div>
          </article>
        `
          )
          .join('')}
      </div>
    </section>
  `;
}

function getSpecialistName(list, id) {
  const match = list.find((item) => item.id === id);
  return match ? match.name : 'Sin especialista';
}

export function mountAgendaView() {
  const container = document.querySelector('.card-grid');
  if (!container) {
    return;
  }

  container.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-action]');
    if (!button) {
      return;
    }
    const action = button.dataset.action;
    const id = button.dataset.id;
    const status = action === 'confirm' ? 'confirmado' : 'cancelado';
    const currentState = getState();
    const nextAppointments = updateAppointmentStatus(
      currentState.appointments || [],
      id,
      status
    );
    setState({ appointments: nextAppointments });
  });
}
