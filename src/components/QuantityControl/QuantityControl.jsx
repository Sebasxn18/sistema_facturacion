import { Minus, Plus } from 'lucide-react';
import './QuantityControl.css';

function QuantityControl({ value, onDecrease, onIncrease }) {
  return (
    <div className="quantity-control">
      <button type="button" className="quantity-control__button" onClick={onDecrease}>
        <Minus size={14} />
      </button>
      <span className="quantity-control__value">{value}</span>
      <button type="button" className="quantity-control__button" onClick={onIncrease}>
        <Plus size={14} />
      </button>
    </div>
  );
}

export default QuantityControl;
