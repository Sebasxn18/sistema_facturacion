import './PaymentCard.css';

const methods = ['Efectivo', 'Tarjeta', 'Transferencia'];

function PaymentCard({ paymentMethod, setPaymentMethod, receivedAmount, setReceivedAmount, changeAmount }) {
  return (
    <div className="payment-card">
      <div className="payment-card__header">
        <h2>Método de pago</h2>
      </div>
      <div className="payment-card__field">
        <label>Método de pago</label>
        <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
          {methods.map((method) => (
            <option key={method} value={method}>
              {method}
            </option>
          ))}
        </select>
      </div>
      <div className="payment-card__field">
        <label>Pago recibido</label>
        <input
          type="number"
          min="0"
          value={receivedAmount}
          onChange={(e) => setReceivedAmount(e.target.value)}
          placeholder="S/0.00"
        />
      </div>
      <div className="payment-card__field payment-card__change">
        <span>Vuelto:</span>
        <strong>{changeAmount}</strong>
      </div>
    </div>
  );
}

export default PaymentCard;
