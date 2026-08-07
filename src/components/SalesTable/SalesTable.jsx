import './SalesTable.css';

function SalesTable({ sales }) {
  return (
    <div className="sales-table-wrapper">
      <table className="sales-table">
        <thead>
          <tr>
            <th>ID Venta</th>
            <th>Cliente</th>
            <th>Total</th>
            <th>Hora</th>
          </tr>
        </thead>
        <tbody>
          {sales.map((sale) => (
            <tr key={sale.id}>
              <td>{sale.id}</td>
              <td>{sale.client}</td>
              <td>{sale.total}</td>
              <td>{sale.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SalesTable;
