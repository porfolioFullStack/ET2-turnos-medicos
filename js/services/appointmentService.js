const STORAGE_PREFIX = 'tm_';
const APPOINTMENTS_KEY = `${STORAGE_PREFIX}appointments`;

function saveAppointments(list) {
  localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(list));
}

export function addAppointment(currentList, appointment) {
  const nextList = [...currentList, appointment];
  saveAppointments(nextList);
  return nextList;
}

export function updateAppointmentStatus(currentList, id, status) {
  const nextList = currentList.map((item) =>
    item.id === id ? { ...item, status } : item
  );
  saveAppointments(nextList);
  return nextList;
}
