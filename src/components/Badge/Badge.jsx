import './Badge.css';

const statusStyles = {
  Disponible: 'badge--green',
  'Stock Bajo': 'badge--orange',
  Agotado: 'badge--red',
  Pagada: 'badge--green',
  Pendiente: 'badge--orange',
  Anulada: 'badge--red'
};

function Badge({ label, className = '' }) {
  const statusClass = statusStyles[label] || 'badge--gray';
  return <span className={`badge ${statusClass} ${className}`.trim()}>{label}</span>;
}

export default Badge;
