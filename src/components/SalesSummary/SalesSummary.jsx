import './SalesSummary.css';

function SalesSummary({ subtotal, igv, discount, total }) {
  return (
    <div className="sales-summary-card">
      <div className="sales-summary-header">
        <h2>Resumen de venta</h2>
      </div>
      <div className="sales-summary-row">
        <span>Subtotal:</span>
        <strong>{subtotal}</strong>
      </div>
      <div className="sales-summary-row">
        <span>IGV (18%):</span>
        <strong>{igv}</strong>
      </div>
      <div className="sales-summary-row">
        <span>Descuento:</span>
        <strong>{discount}</strong>
      </div>
      <div className="sales-summary-divider" />
      <div className="sales-summary-row sales-summary-total">
        <span>TOTAL:</span>
        <strong>{total}</strong>
      </div>
    </div>
  );
}

export default SalesSummary;
