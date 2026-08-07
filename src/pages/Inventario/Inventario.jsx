import './Inventario.css';
import { useMemo, useState } from 'react';
import { Plus, Eye, Pencil, Trash2 } from 'lucide-react';
import Sidebar from '../../components/Sidebar/Sidebar.jsx';
import SearchBar from '../../components/SearchBar/SearchBar.jsx';
import Pagination from '../../components/Pagination/Pagination.jsx';
import InventoryTabs from '../../components/InventoryTabs/InventoryTabs.jsx';
import DataTable from '../../components/DataTable/DataTable.jsx';
import Badge from '../../components/Badge/Badge.jsx';
import PrimaryButton from '../../components/PrimaryButton/PrimaryButton.jsx';
import Modal from '../../components/Modal/Modal.jsx';
import InventoryForm from '../../components/InventoryForm/InventoryForm.jsx';
import { useInventory } from '../../contexts/InventoryContext.jsx';

const initialInventoryItems = [
  {
    code: '7501031311309',
    product: 'Coca Cola 500ml',
    category: 'Bebidas',
    price: 'S/3.50',
    stock: 52,
    status: 'Disponible'
  },
  {
    code: '7501031311310',
    product: 'Inka Kola 1L',
    category: 'Bebidas',
    price: 'S/4.50',
    stock: 35,
    status: 'Disponible'
  },
  {
    code: '7501031311311',
    product: 'Galletas Oreo 108g',
    category: 'Galletas',
    price: 'S/4.00',
    stock: 10,
    status: 'Stock Bajo'
  },
  {
    code: '7501031311312',
    product: 'Leche Gloria 1L',
    category: 'Lácteos',
    price: 'S/5.20',
    stock: 0,
    status: 'Agotado'
  }
];

function Inventario() {
  const [activeTab, setActiveTab] = useState('Productos');
  const [searchValue, setSearchValue] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [category, setCategory] = useState('Todas');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formError, setFormError] = useState('');
  const { items, addItem, deleteItem } = useInventory();

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesQuery = `${item.code} ${item.product}`
        .toLowerCase()
        .includes(searchValue.toLowerCase());
      const matchesCategory = category === 'Todas' || item.category === category;
      return matchesQuery && matchesCategory;
    });
  }, [searchValue, category, items]);

  const handleDeleteItem = async (code) => {
    const confirmed = window.confirm('¿Seguro que quieres eliminar este producto?');
    if (!confirmed) return;

    await deleteItem(code);
  };

  const handleAddItem = async (itemData) => {
    setFormError('');

    if (!itemData.code || !itemData.product || !itemData.category || !itemData.price || itemData.stock === '') {
      setFormError('Todos los campos son obligatorios.');
      return;
    }

    if (items.some((item) => item.code === itemData.code)) {
      setFormError('Ya existe un producto con este código.');
      return;
    }

    const normalizedStatus = itemData.stock > 0 ? 'Disponible' : 'Agotado';

    await addItem({
      code: itemData.code,
      product: itemData.product,
      category: itemData.category,
      price: itemData.price,
      stock: itemData.stock,
      status: normalizedStatus
    });

    setIsModalOpen(false);
  };

  const inventoryColumns = [
    { header: 'Código', accessor: 'code' },
    { header: 'Producto', accessor: 'product' },
    { header: 'Categoría', accessor: 'category' },
    { header: 'Precio', accessor: 'price' },
    { header: 'Stock', accessor: 'stock' },
    {
      header: 'Estado',
      render: (item) => <Badge label={item.status} />
    },
    {
      header: 'Acciones',
      render: (item) => (
        <div className="inventory-actions">
          <button className="action-button" type="button" aria-label="Ver detalle">
            <Eye size={16} />
          </button>
          <button className="action-button" type="button" aria-label="Editar">
            <Pencil size={16} />
          </button>
          <button
            className="action-button"
            type="button"
            aria-label="Eliminar"
            onClick={() => handleDeleteItem(item.code)}
          >
            <Trash2 size={16} />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="inventario-page">
      <Sidebar />
      <main className="inventario-main">
        <section className="inventario-header">
          <h1>Inventario</h1>
          <PrimaryButton icon={<Plus size={18} />} onClick={() => {
            setFormError('');
            setIsModalOpen(true);
          }}>
            Registrar ingreso
          </PrimaryButton>
        </section>
        <InventoryTabs activeTab={activeTab} onTabChange={setActiveTab} />
        <div className="inventario-filters">
          <SearchBar
            placeholder="Buscar por código o nombre"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
          <div className="inventario-filter-select">
            <label>Filtrar por categoría</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option>Todas</option>
              <option>Bebidas</option>
              <option>Galletas</option>
              <option>Lácteos</option>
            </select>
          </div>
        </div>
        <DataTable columns={inventoryColumns} data={filteredItems} rowKey="code" />
        <Pagination currentPage={currentPage} onPageChange={setCurrentPage} pages={[1, 2, 3]} />
      </main>

      {isModalOpen && (
        <Modal title="Registrar ingreso" onClose={() => setIsModalOpen(false)}>
          <InventoryForm
            onSubmit={handleAddItem}
            onCancel={() => setIsModalOpen(false)}
          />
          {formError && <p className="form-error">{formError}</p>}
        </Modal>
      )}
    </div>
  );
}

export default Inventario;
