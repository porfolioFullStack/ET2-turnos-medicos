const STORAGE_PREFIX = 'tm_';

function readStored(key) {
  const raw = localStorage.getItem(`${STORAGE_PREFIX}${key}`);
  if (!raw) {
    return null;
  }
  try {
    return JSON.parse(raw);
  } catch (error) {
    return null;
  }
}

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to load data');
  }
  return response.json();
}

async function loadCollection(key, url) {
  const stored = readStored(key);
  if (stored) {
    return stored;
  }
  const data = await fetchJson(url);
  localStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(data));
  return data;
}

export async function loadInitialData() {
  const [specialties, specialists, appointments] = await Promise.all([
    loadCollection('specialties', 'data/specialties.json'),
    loadCollection('specialists', 'data/specialists.json'),
    loadCollection('appointments', 'data/appointments.json')
  ]);

  return { specialties, specialists, appointments };
}
