import { useMemo, useState } from 'react';
import { Plus, Eye, Pencil, Trash2 } from 'lucide-react';
import Sidebar from '../../components/Sidebar/Sidebar.jsx';
import SearchBar from '../../components/SearchBar/SearchBar.jsx';
import Pagination from '../../components/Pagination/Pagination.jsx';
import DataTable from '../../components/DataTable/DataTable.jsx';
import PrimaryButton from '../../components/PrimaryButton/PrimaryButton.jsx';
import Modal from '../../components/Modal/Modal.jsx';
import ClientForm from '../../components/ClientForm/ClientForm.jsx';
import { useClients } from '../../contexts/ClientsContext.jsx';
import { isValidEmail, isValidDni } from '../../utils/format.js';
import './Clientes.css';

function Clientes() {
  const [query, setQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formError, setFormError] = useState('');
  const [editingClient, setEditingClient] = useState(null);

  const { clients, loading, addClient, updateClient, deleteClient } = useClients();

  const filteredClients = useMemo(
    () =>
      clients.filter((client) =>
        `${client.dni} ${client.name}`.toLowerCase().includes(query.toLowerCase())
      ),
    [clients, query]
  );

  const clientColumns = [
    { header: 'DNI/RUC', accessor: 'dni' },
    { header: 'Nombre completo', accessor: 'name' },
    { header: 'Teléfono', accessor: 'phone' },
    {
      header: 'Acciones',
      render: (client) => (
        <div className="table-actions">
          <button className="action-button" type="button" aria-label="Ver detalle">
            <Eye size={16} />
          </button>
          <button
            className="action-button"
            type="button"
            aria-label="Editar cliente"
            onClick={() => handleEditClient(client)}
          >
            <Pencil size={16} />
          </button>
          <button
            className="action-button"
            type="button"
            aria-label="Eliminar cliente"
            onClick={() => handleDeleteClient(client.id)}
          >
            <Trash2 size={16} />
          </button>
        </div>
      )
    }
  ];

  const handleCreateClient = async (clientData) => {
    setFormError('');

    const trimmedDni = clientData.dni.trim();
    const trimmedName = clientData.name.trim();
    const trimmedPhone = clientData.phone.trim();
    const trimmedEmail = clientData.email.trim();

    if (!trimmedDni || !trimmedName || !trimmedPhone || !trimmedEmail) {
      setFormError('Todos los campos son obligatorios.');
      return;
    }

    if (!isValidDni(trimmedDni)) {
      setFormError('DNI/RUC inválido.');
      return;
    }

    if (!isValidEmail(trimmedEmail)) {
      setFormError('Correo electrónico inválido.');
      return;
    }

    try {
      await addClient({
        dni: trimmedDni,
        name: trimmedName,
        phone: trimmedPhone,
        email: trimmedEmail
      });
      setFormError('');
      setIsModalOpen(false);
    } catch {
      setFormError('No se pudo registrar el cliente. Intenta nuevamente.');
    }
  };

  const handleEditClient = (client) => {
    setEditingClient(client);
    setFormError('');
    setIsModalOpen(true);
  };

  const handleDeleteClient = async (clientId) => {
    const confirmed = window.confirm('¿Seguro que quieres eliminar este cliente?');
    if (!confirmed) return;

    try {
      await deleteClient(clientId);
    } catch {
      setFormError('No se pudo eliminar el cliente. Intenta nuevamente.');
    }
  };

  const handleUpdateClient = async (clientData) => {
    setFormError('');

    const trimmedDni = clientData.dni.trim();
    const trimmedName = clientData.name.trim();
    const trimmedPhone = clientData.phone.trim();
    const trimmedEmail = clientData.email.trim();

    if (!trimmedDni || !trimmedName || !trimmedPhone || !trimmedEmail) {
      setFormError('Todos los campos son obligatorios.');
      return;
    }

    if (!isValidDni(trimmedDni)) {
      setFormError('DNI/RUC inválido.');
      return;
    }

    if (!isValidEmail(trimmedEmail)) {
      setFormError('Correo electrónico inválido.');
      return;
    }

    try {
      await updateClient({
        id: editingClient.id,
        dni: trimmedDni,
        name: trimmedName,
        phone: trimmedPhone,
        email: trimmedEmail
      });
      setEditingClient(null);
      setFormError('');
      setIsModalOpen(false);
    } catch {
      setFormError('No se pudo actualizar el cliente. Intenta nuevamente.');
    }
  };

  return (
    <div className="clientes-page">
      <Sidebar />
      <main className="clientes-main">
        <section className="clientes-header">
          <h1>CLIENTES</h1>
          <div className="clientes-controls">
            <SearchBar
              placeholder="Buscar por DNI o nombre"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <PrimaryButton
            icon={<Plus size={18} />}
            onClick={() => {
              setFormError('');
              setEditingClient(null);
              setIsModalOpen(true);
            }}
          >
            Registrar cliente
          </PrimaryButton>
          </div>
        </section>

        <section className="clientes-table-section">
          <DataTable columns={clientColumns} data={filteredClients} rowKey="id" />
          <Pagination currentPage={currentPage} onPageChange={setCurrentPage} pages={[1, 2, 3]} />
        </section>
      </main>

      {isModalOpen && (
        <Modal title={editingClient ? 'Editar cliente' : 'Registrar cliente'} onClose={() => {
            setIsModalOpen(false);
            setEditingClient(null);
          }}>
          <ClientForm
            initialValues={editingClient ?? {}}
            onSubmit={editingClient ? handleUpdateClient : handleCreateClient}
            onCancel={() => {
              setIsModalOpen(false);
              setEditingClient(null);
            }}
          />
          {formError && <p className="form-error">{formError}</p>}
          {loading && <p className="form-status">Guardando cliente...</p>}
        </Modal>
      )}
    </div>
  );
}

export default Clientes;
