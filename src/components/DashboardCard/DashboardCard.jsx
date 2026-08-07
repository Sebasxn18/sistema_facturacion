import { ArrowUpRight } from 'lucide-react';
import './DashboardCard.css';

function DashboardCard({ card }) {
  return (
    <article className="dashboard-card">
      <div className="dashboard-card__header">
        <span>{card.title}</span>
        <div className={`dashboard-card__indicator ${card.status}`}>
          <ArrowUpRight size={16} />
          <strong>{card.detail}</strong>
        </div>
      </div>
      <strong className="dashboard-card__value">{card.value}</strong>
    </article>
  );
}

export default DashboardCard;
