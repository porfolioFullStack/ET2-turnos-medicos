import { getState, setState } from '../store.js';
import { addAppointment } from '../services/appointmentService.js';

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
  const formState = state.ui?.appointmentForm || { errors: [], success: '' };
  const hasErrors = formState.errors.length > 0;

  return `
    <section class="panel">
      <h2>Solicitud de turno</h2>
      <p class="meta">Formulario base para la etapa de turnos.</p>
      ${hasErrors ? renderErrors(formState.errors) : ''}
      ${formState.success ? `<p class="meta">${formState.success}</p>` : ''}
      <form class="form-grid" id="appointment-form">
        <label>
          Paciente
          <input type="text" name="patient" placeholder="Nombre y apellido" required>
        </label>
        <label>
          Especialista
          <select name="specialist" required>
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
          <input type="date" name="date" required>
        </label>
        <label>
          Horario
          <input type="time" name="time" required>
        </label>
        <label>
          Motivo
          <textarea name="reason" rows="3" placeholder="Motivo de consulta"></textarea>
        </label>
        <button type="submit">Guardar solicitud</button>
      </form>
    </section>
  `;
}

function renderErrors(errors) {
  return `
    <div class="card" style="border-color: #e06b4f;">
      <h3>Revisar datos</h3>
      <ul>
        ${errors.map((item) => `<li>${item}</li>`).join('')}
      </ul>
    </div>
  `;
}

function validateForm(values) {
  const errors = [];
  if (!values.patient) {
    errors.push('El nombre del paciente es obligatorio.');
  }
  if (!values.specialist) {
    errors.push('Selecciona un especialista.');
  }
  if (!values.date) {
    errors.push('Selecciona una fecha.');
  }
  if (!values.time) {
    errors.push('Selecciona un horario.');
  }
  return errors;
}

function buildFormValues(form) {
  return {
    patient: form.patient.value.trim(),
    specialist: form.specialist.value,
    date: form.date.value,
    time: form.time.value,
    reason: form.reason.value.trim()
  };
}

export function mountAppointmentNewView() {
  const form = document.getElementById('appointment-form');
  if (!form) {
    return;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const values = buildFormValues(form);
    const errors = validateForm(values);
    const currentUi = getState().ui || {};

    if (errors.length) {
      setState({ ui: { ...currentUi, appointmentForm: { errors, success: '' } } });
      return;
    }

    const currentState = getState();
    const newAppointment = {
      id: `turno-${Date.now()}`,
      patientName: values.patient,
      specialistId: values.specialist,
      date: values.date,
      time: values.time,
      reason: values.reason,
      status: 'pendiente'
    };

    const nextAppointments = addAppointment(
      currentState.appointments || [],
      newAppointment
    );

    setState({
      appointments: nextAppointments,
      ui: {
        ...currentUi,
        appointmentForm: {
          errors: [],
          success: 'Turno registrado como pendiente.'
        }
      }
    });

    form.reset();
  });
}
