import { useState } from 'react';
import PrimaryButton from '../PrimaryButton/PrimaryButton.jsx';
import './InventoryForm.css';

function InventoryForm({ initialValues = {}, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    code: initialValues.code || '',
    product: initialValues.product || '',
    category: initialValues.category || '',
    price: initialValues.price || '',
    stock: initialValues.stock || ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field) => (event) => {
    setForm((current) => ({
      ...current,
      [field]: event.target.value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    try {
      await onSubmit({
        ...form,
        stock: Number(form.stock),
        price: form.price.toString().startsWith('S/') ? form.price : `S/${Number(form.price).toFixed(2)}`
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="inventory-form" onSubmit={handleSubmit}>
      <div className="inventory-form__row">
        <label>
          Código
          <input type="text" value={form.code} onChange={handleChange('code')} required />
        </label>
        <label>
          Producto
          <input type="text" value={form.product} onChange={handleChange('product')} required />
        </label>
      </div>
      <div className="inventory-form__row">
          <label>
          Categoría
          <input type="text" value={form.category} onChange={handleChange('category')} required />
        </label>
        <label>
          Precio
          <input
            type="number"
            min="0"
            step="0.01"
            value={form.price}
            onChange={handleChange('price')}
            required
          />
        </label>
      </div>
      <div className="inventory-form__row">
        <label>
          Stock
          <input type="number" min="0" value={form.stock} onChange={handleChange('stock')} required />
        </label>
      </div>
      <div className="inventory-form__actions">
        <PrimaryButton type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Guardando...' : 'Agregar producto'}
        </PrimaryButton>
        <button type="button" className="secondary-button" onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </form>
  );
}

export default InventoryForm;
