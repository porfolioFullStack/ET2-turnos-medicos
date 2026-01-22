import { homeView } from './views/home.js';
import { specialtiesView, mountSpecialtiesView } from './views/specialties.js';
import { specialistProfileView } from './views/specialists.js';
import { appointmentNewView, mountAppointmentNewView } from './views/appointmentNew.js';
import { dashboardView } from './views/dashboard.js';
import { agendaView, mountAgendaView } from './views/agenda.js';
import { notFoundView } from './views/notFound.js';

export const routes = [
  { path: '/home', view: homeView },
  { path: '/specialties', view: specialtiesView, mount: mountSpecialtiesView },
  { path: '/specialists/:id', view: specialistProfileView },
  { path: '/appointments/new', view: appointmentNewView, mount: mountAppointmentNewView },
  { path: '/dashboard', view: dashboardView },
  { path: '/agenda', view: agendaView, mount: mountAgendaView },
  { path: '*', view: notFoundView }
];
