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
  const role = state.role || 'patient';

  const visibleAppointments =
    role === 'patient'
      ? appointments.filter((item) => item.status !== 'cancelado')
      : appointments;

  return `
    <section class="panel">
      <h2>${getAgendaTitle(role)}</h2>
      <p class="meta">${getAgendaCopy(role)}</p>
      <div class="card-grid">
        ${visibleAppointments
          .map(
            (item) => `
          <article class="card">
            <h3>${item.date} - ${item.time}</h3>
            <p class="meta">Paciente: ${item.patientName}</p>
            <p class="meta">Especialista: ${getSpecialistName(specialists, item.specialistId)}</p>
            <p class="meta">Estado: ${item.status}</p>
            ${renderAgendaActions(role, item.status, item.id)}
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

function getAgendaCopy(role) {
  if (role === 'specialist') {
    return 'Agenda personal con acciones sobre turnos.';
  }
  if (role === 'admin') {
    return 'Agenda global del sistema.';
  }
  return 'Tus turnos solicitados y confirmados.';
}

function getAgendaTitle(role) {
  if (role === 'specialist') {
    return 'Agenda del especialista';
  }
  if (role === 'admin') {
    return 'Agenda del administrador';
  }
  return 'Agenda del paciente';
}

function renderAgendaActions(role, status, id) {
  if (role === 'patient') {
    if (status === 'pendiente' || status === 'confirmado') {
      return `
        <div>
          <button type="button" data-action="cancel" data-id="${id}">Cancelar</button>
        </div>
      `;
    }
    return '';
  }
  if (status === 'pendiente') {
    return `
      <div>
        <button type="button" data-action="confirm" data-id="${id}">Confirmar</button>
        <button type="button" data-action="cancel" data-id="${id}">Cancelar</button>
      </div>
    `;
  }
  if (status === 'confirmado') {
    return `
      <div>
        <button type="button" data-action="cancel" data-id="${id}">Cancelar</button>
      </div>
    `;
  }
  return '';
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
