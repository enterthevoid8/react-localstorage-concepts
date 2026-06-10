export function setItem(key, value) {
  localStorage.setItem(key, value);
}

export function getItem(key) {
  return localStorage.getItem(key);
}

export function removeItem(key) {
  localStorage.removeItem(key);
}

export function clearAllStorage() {
  localStorage.clear();
}

export function setJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getJSON(key, fallbackValue) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallbackValue;
  } catch (error) {
    console.error("Failed to parse localStorage JSON", error);
    return fallbackValue;
  }
}
