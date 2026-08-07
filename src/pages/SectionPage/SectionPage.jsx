import './SectionPage.css';

function SectionPage({ title }) {
  return (
    <div className="section-page">
      <div className="section-page__header">
        <h1>{title}</h1>
        <p>Este módulo estará disponible pronto. Mantén el mismo estilo limpio del dashboard.</p>
      </div>
    </div>
  );
}

export default SectionPage;
