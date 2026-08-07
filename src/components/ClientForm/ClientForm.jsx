import { useState } from 'react';
import PrimaryButton from '../PrimaryButton/PrimaryButton.jsx';
import './ClientForm.css';

function ClientForm({ initialValues = {}, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    dni: initialValues.dni || '',
    name: initialValues.name || '',
    phone: initialValues.phone || '',
    email: initialValues.email || ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    try {
      await onSubmit(form);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="client-form" onSubmit={handleSubmit}>
      <div className="client-form__row">
        <label>
          DNI/RUC
          <input type="text" value={form.dni} onChange={handleChange('dni')} required />
        </label>
        <label>
          Nombre completo
          <input type="text" value={form.name} onChange={handleChange('name')} required />
        </label>
      </div>
      <div className="client-form__row">
        <label>
          Teléfono
          <input type="tel" value={form.phone} onChange={handleChange('phone')} required />
        </label>
        <label>
          Correo electrónico
          <input type="email" value={form.email} onChange={handleChange('email')} required />
        </label>
      </div>
      <div className="client-form__actions">
        <PrimaryButton type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Guardando...' : 'Guardar cliente'}
        </PrimaryButton>
        <button type="button" className="secondary-button" onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </form>
  );
}

export default ClientForm;
