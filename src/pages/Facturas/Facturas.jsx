import { useState } from 'react';
import { FileText, Printer, Download, Slash, Trash2 } from 'lucide-react';
import Sidebar from '../../components/Sidebar/Sidebar';
import SearchBar from '../../components/SearchBar/SearchBar';
import Pagination from '../../components/Pagination/Pagination';
import DataTable from '../../components/DataTable/DataTable';
import Badge from '../../components/Badge/Badge';
import { useInvoice } from '../../contexts/InvoiceContext.jsx';
import './Facturas.css';

function Facturas() {
  const { invoices, deleteInvoice } = useInvoice();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('Todos');
  const [dateFilter, setDateFilter] = useState('Todas');
  const [currentPage, setCurrentPage] = useState(1);

  const handleDeleteInvoice = (invoiceId) => {
    const confirmed = window.confirm('¿Eliminar esta factura? Esta acción no se puede deshacer.');
    if (confirmed) {
      deleteInvoice(invoiceId);
    }
  };

  const filteredInvoices = invoices.filter((invoice) => {
    const matchesSearch =
      (invoice.id || invoice.id === 0 ? String(invoice.id) : '')
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      (invoice.cliente || invoice.client || '')
        .toLowerCase()
        .includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'Todos' || invoice.estado === statusFilter || invoice.status === statusFilter;
    const matchesDate = dateFilter === 'Todas';

    return matchesSearch && matchesStatus && matchesDate;
  });

  const columns = [
    { header: 'N° Factura', accessor: 'id' },
    { header: 'Cliente', accessor: 'cliente' },
    { header: 'Fecha', accessor: 'fecha' },
    { header: 'Total', accessor: 'total' },
    {
      header: 'Estado',
      render: (item) => <Badge label={item.estado} />
    },
    {
      header: 'Acciones',
      render: (item) => (
        <div className="invoice-actions">
          <button type="button" className="icon-button" aria-label="Ver detalle">
            <FileText size={18} />
          </button>
          <button type="button" className="icon-button" aria-label="Imprimir PDF">
            <Printer size={18} />
          </button>
          <button type="button" className="icon-button" aria-label="Descargar PDF">
            <Download size={18} />
          </button>
          <button type="button" className="icon-button" aria-label="Anular factura">
            <Slash size={18} />
          </button>
          <button
            type="button"
            className="icon-button icon-button--danger"
            aria-label="Eliminar factura"
            onClick={() => handleDeleteInvoice(item.id)}
          >
            <Trash2 size={18} />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="facturas-page">
      <Sidebar />
      <main className="facturas-main">
        <div className="facturas-header">
          <div>
            <h1>Facturas</h1>
            <span className="admin-mode-badge">MODO ADMIN</span>
          </div>
        </div>

        <section className="facturas-filters">
          <SearchBar
            placeholder="Buscar por número de factura o cliente"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="facturas-filter-group">
            <div className="filter-select">
              <label>Estado</label>
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="Todos">Todos</option>
                <option value="Pagada">Pagada</option>
                <option value="Pendiente">Pendiente</option>
                <option value="Anulada">Anulada</option>
              </select>
            </div>
            <div className="filter-select">
              <label>Fecha</label>
              <select value={dateFilter} onChange={(e) => setDateFilter(e.target.value)}>
                <option value="Todas">Todas</option>
                <option value="Hoy">Hoy</option>
                <option value="Últimos 7 días">Últimos 7 días</option>
                <option value="Últimos 30 días">Últimos 30 días</option>
              </select>
            </div>
          </div>
        </section>

        <section className="facturas-table-card">
          <DataTable columns={columns} data={filteredInvoices} rowKey="id" />
          <Pagination currentPage={currentPage} onPageChange={setCurrentPage} pages={[1, 2, 3]} />
        </section>
      </main>
    </div>
  );
}

export default Facturas;
