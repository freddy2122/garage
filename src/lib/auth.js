const ADMIN_TOKEN_KEY = 'joyce_admin_token';
const GARAGE_TOKEN_KEY = 'joyce_garage_token';

export function getAdminToken() {
  return localStorage.getItem(ADMIN_TOKEN_KEY);
}

export function setAdminToken(token) {
  localStorage.setItem(ADMIN_TOKEN_KEY, token);
}

export function clearAdminToken() {
  localStorage.removeItem(ADMIN_TOKEN_KEY);
}

export function getGarageToken() {
  return localStorage.getItem(GARAGE_TOKEN_KEY);
}

export function setGarageToken(token) {
  localStorage.setItem(GARAGE_TOKEN_KEY, token);
}

export function clearGarageToken() {
  localStorage.removeItem(GARAGE_TOKEN_KEY);
}
