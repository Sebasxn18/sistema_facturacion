import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const InvoiceContext = createContext(null);
const INVOICE_STORAGE_KEY = 'factuSys_invoices';

function normalizeInvoice(invoice) {
  const dateValue = invoice.date || invoice.fecha || new Date().toISOString();
  return {
    ...invoice,
    cliente: invoice.cliente || invoice.client || '',
    fecha: invoice.fecha || (invoice.date ? new Date(invoice.date).toLocaleDateString('es-PE') : new Date().toLocaleDateString('es-PE')),
    estado: invoice.estado || invoice.status || 'Pagada',
    date: invoice.date || dateValue
  };
}

function getLocalInvoices() {
  try {
    const stored = window.localStorage.getItem(INVOICE_STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

function saveLocalInvoices(invoices) {
  try {
    window.localStorage.setItem(INVOICE_STORAGE_KEY, JSON.stringify(invoices));
  } catch {
    // ignore storage errors
  }
}

export function InvoiceProvider({ children }) {
  const [invoices, setInvoices] = useState([]);

  useEffect(() => {
    const localInvoices = getLocalInvoices();
    setInvoices((localInvoices ?? []).map(normalizeInvoice));
  }, []);

  const addInvoice = useCallback(async (invoice) => {
    const invoiceWithId = normalizeInvoice({
      id: invoice.id || `F-${Date.now()}`,
      cliente: invoice.cliente || invoice.client || '',
      fecha: invoice.fecha || new Date().toLocaleDateString('es-PE'),
      estado: invoice.estado || invoice.status || 'Pagada',
      date: invoice.date || new Date().toISOString(),
      ...invoice
    });

    setInvoices((currentInvoices) => {
      const nextInvoices = [invoiceWithId, ...currentInvoices];
      saveLocalInvoices(nextInvoices);
      return nextInvoices;
    });

    return invoiceWithId;
  }, []);

  const deleteInvoice = useCallback((invoiceId) => {
    setInvoices((currentInvoices) => {
      const nextInvoices = currentInvoices.filter((invoice) => invoice.id !== invoiceId);
      saveLocalInvoices(nextInvoices);
      return nextInvoices;
    });
  }, []);

  const value = useMemo(
    () => ({ invoices, addInvoice, deleteInvoice }),
    [invoices, addInvoice, deleteInvoice]
  );

  return <InvoiceContext.Provider value={value}>{children}</InvoiceContext.Provider>;
}

export function useInvoice() {
  const context = useContext(InvoiceContext);
  if (!context) {
    throw new Error('useInvoice debe usarse dentro de InvoiceProvider');
  }
  return context;
}
