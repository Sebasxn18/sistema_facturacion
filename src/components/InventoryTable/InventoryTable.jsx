import './InventoryTable.css';
import Badge from '../Badge/Badge.jsx';
import { Eye, Pencil, Trash2 } from 'lucide-react';

function InventoryTable({ items }) {
  return (
    <div className="inventory-table-card">
      <div className="inventory-table-wrapper">
        <table className="inventory-table">
          <thead>
            <tr>
              <th>Código</th>
              <th>Producto</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.code}>
                <td>{item.code}</td>
                <td>{item.product}</td>
                <td>{item.category}</td>
                <td>{item.price}</td>
                <td>{item.stock}</td>
                <td>
                  <Badge label={item.status} />
                </td>
                <td>
                  <div className="inventory-actions">
                    <button className="action-button" aria-label="Ver detalle">
                      <Eye size={16} />
                    </button>
                    <button className="action-button" aria-label="Editar">
                      <Pencil size={16} />
                    </button>
                    <button className="action-button" aria-label="Eliminar">
                      <Trash2 size={16} />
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

export default InventoryTable;
