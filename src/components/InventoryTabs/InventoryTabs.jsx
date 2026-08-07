import './InventoryTabs.css';

const tabs = ['Productos', 'Ingresos', 'Movimientos', 'Alertas'];

function InventoryTabs({ activeTab, onTabChange }) {
  return (
    <div className="inventory-tabs">
      {tabs.map((tab) => (
        <button
          key={tab}
          className={`inventory-tab ${activeTab === tab ? 'active' : ''}`}
          onClick={() => onTabChange(tab)}
          type="button"
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

export default InventoryTabs;
