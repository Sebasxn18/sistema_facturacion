const CURRENT_USER_KEY = 'factuSys_currentUser';

export function getCurrentUser() {
  try {
    const stored = window.localStorage.getItem(CURRENT_USER_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

export function setCurrentUser(user) {
  try {
    window.localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  } catch {}
}

export function logoutUser() {
  window.localStorage.removeItem(CURRENT_USER_KEY);
}
