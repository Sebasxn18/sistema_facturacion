export function formatCurrency(value) {
  const number = Number(value ?? 0);
  return `S/${number.toFixed(2)}`;
}

export function formatDate(value) {
  return new Date(value).toLocaleDateString('es-PE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isValidDni(dni) {
  return /^\d{8,11}$/.test(dni);
}

export function isPositiveInteger(value) {
  return Number.isInteger(value) && value > 0;
}
