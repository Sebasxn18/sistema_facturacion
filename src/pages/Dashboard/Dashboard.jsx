import { useMemo } from 'react';
import Sidebar from '../../components/Sidebar/Sidebar.jsx';
import DashboardCard from '../../components/DashboardCard/DashboardCard.jsx';
import SalesTable from '../../components/SalesTable/SalesTable.jsx';
import { useInventory } from '../../contexts/InventoryContext.jsx';
import { useInvoice } from '../../contexts/InvoiceContext.jsx';
import './Dashboard.css';

function formatCurrency(value) {
  return `S/${value.toFixed(2)}`;
}

function parseInvoiceTotal(total) {
  if (typeof total === 'number') return total;
  if (typeof total === 'string') {
    const numeric = Number(total.replace(/[^\d.]/g, ''));
    return Number.isNaN(numeric) ? 0 : numeric;
  }
  return 0;
}

function getInvoiceDate(invoice) {
  return invoice.date ? new Date(invoice.date) : new Date(invoice.fecha);
}

function getCurrentMonthTotals(items) {
  const now = new Date();
  return items.reduce((sum, item) => {
    const date = getInvoiceDate(item);
    return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear()
      ? sum + parseInvoiceTotal(item.total)
      : sum;
  }, 0);
}

function getTodayTotals(items) {
  const now = new Date();
  return items.reduce((sum, item) => {
    const date = getInvoiceDate(item);
    return (
      date.getDate() === now.getDate() &&
      date.getMonth() === now.getMonth() &&
      date.getFullYear() === now.getFullYear()
    )
      ? sum + parseInvoiceTotal(item.total)
      : sum;
  }, 0);
}

function Dashboard() {
  const { items } = useInventory();
  const { invoices } = useInvoice();

  const todaySalesTotal = useMemo(() => getTodayTotals(invoices), [invoices]);
  const monthSalesTotal = useMemo(() => getCurrentMonthTotals(invoices), [invoices]);
  const inventoryCount = useMemo(() => items.length, [items]);
  const invoiceCount = useMemo(
    () => invoices.filter((invoice) => {
      const now = new Date();
      const date = new Date(invoice.date);
      return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
    }).length,
    [invoices]
  );

  const cards = [
    {
      title: 'Ventas de hoy',
      value: formatCurrency(todaySalesTotal),
      detail: 'Actual',
      status: 'good'
    },
    {
      title: 'Ventas del mes',
      value: formatCurrency(monthSalesTotal),
      detail: 'Actual',
      status: 'good'
    },
    {
      title: 'Productos de inventario',
      value: String(inventoryCount),
      detail: 'Activo',
      status: 'neutral'
    },
    {
      title: 'Facturas emitidas',
      value: String(invoiceCount),
      detail: 'Este mes',
      status: 'neutral'
    }
  ];

  const recentSales = useMemo(
    () => invoices.map((invoice) => ({
      id: invoice.id,
      client: invoice.cliente,
      total: formatCurrency(parseInvoiceTotal(invoice.total)),
      time: new Date(invoice.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    })),
    [invoices]
  );

  return (
    <div className="dashboard-page">
      <Sidebar />
      <main className="dashboard-main">
        <section className="dashboard-header">
          <div>
            <h1>Bienvenido, Juan</h1>
            <p>Aquí tienes un resumen de tu negocio</p>
          </div>
        </section>
        <section className="dashboard-cards">
          {cards.map((card) => (
            <DashboardCard key={card.title} card={card} />
          ))}
        </section>
        <section className="dashboard-table-card">
          <div className="table-card-header">
            <div>
              <h2>Últimas ventas</h2>
            </div>
            <a href="#" className="view-all-link">Ver todas</a>
          </div>
          <SalesTable sales={recentSales} />
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
