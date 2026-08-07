import './ClientTable.css';
import { Edit3, Trash2, Eye } from 'lucide-react';

function ClientTable({ clients }) {
  return (
    <div className="client-table-card">
      <div className="client-table-wrapper">
        <table className="client-table">
          <thead>
            <tr>
              <th>DNI/RUC</th>
              <th>Nombre completo</th>
              <th>Teléfono</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((client) => (
              <tr key={client.dni}>
                <td>{client.dni}</td>
                <td>{client.name}</td>
                <td>{client.phone}</td>
                <td>
                  <div className="table-actions">
                    <button className="action-button" aria-label="Editar cliente">
                      <Edit3 size={16} />
                    </button>
                    <button className="action-button" aria-label="Eliminar cliente">
                      <Trash2 size={16} />
                    </button>
                    <button className="action-button" aria-label="Ver información de cliente">
                      <Eye size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ClientTable;
