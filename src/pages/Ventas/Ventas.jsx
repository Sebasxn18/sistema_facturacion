import { useEffect, useMemo, useState } from 'react';
import Sidebar from '../../components/Sidebar/Sidebar';
import SearchBar from '../../components/SearchBar/SearchBar';
import QuantityControl from '../../components/QuantityControl/QuantityControl';
import SalesSummary from '../../components/SalesSummary/SalesSummary';
import PaymentCard from '../../components/PaymentCard/PaymentCard';
import { useInventory } from '../../contexts/InventoryContext.jsx';
import { useInvoice } from '../../contexts/InvoiceContext.jsx';
import { useClients } from '../../contexts/ClientsContext.jsx';
import './Ventas.css';

function formatCurrency(value) {
  return `S/${value.toFixed(2)}`;
}

function buildProduct(item, quantity = 0, index = 0) {
  const price = typeof item.price === 'string' ? Number(item.price.replace('S/', '')) : item.price;
  return {
    id: item.id || index + 1,
    name: item.product || item.name,
    sku: item.code,
    price: Number.isNaN(price) ? 0 : price,
    quantity
  };
}

function Ventas() {
  const { items: inventoryItems } = useInventory();
  const { addInvoice } = useInvoice();
  const { clients } = useClients();
  const clientOptions = clients.map((client) =>
    typeof client === 'string'
      ? { id: client, name: client }
      : { id: client.id ?? client.name ?? `C-${Date.now()}`, name: client.name ?? client.dni ?? String(client.id) }
  );

  const [products, setProducts] = useState(() =>
    inventoryItems.map((item, index) => buildProduct(item, 0, index))
  );
  const [productSearch, setProductSearch] = useState('');
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [selectedClient, setSelectedClient] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Efectivo');
  const [receivedAmount, setReceivedAmount] = useState('');

  useEffect(() => {
    setProducts((currentProducts) =>
      inventoryItems.map((item, index) => {
        const existing = currentProducts.find((product) => product.sku === item.code);
        return buildProduct(item, existing?.quantity ?? 0, index);
      })
    );
  }, [inventoryItems]);

  useEffect(() => {
    if (clientOptions.length && !selectedClient) {
      setSelectedClient(clientOptions[0].id);
    }
  }, [clientOptions, selectedClient]);

  const filteredProducts = useMemo(
    () =>
      products.filter(
        (product) =>
          product.name.toLowerCase().includes(productSearch.toLowerCase()) ||
          product.sku.toLowerCase().includes(productSearch.toLowerCase())
      ),
    [productSearch, products]
  );

  const subtotal = useMemo(
    () => products.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [products]
  );

  const IGV_RATE = 0.18;
  const igv = useMemo(() => Number((subtotal * IGV_RATE).toFixed(2)), [subtotal]);
  const discount = useMemo(() => (subtotal > 200 ? 15 : 0), [subtotal]);
  const total = useMemo(() => Number((subtotal + igv - discount).toFixed(2)), [subtotal, igv, discount]);
  const changeAmount = useMemo(() => {
    const amount = Number(receivedAmount);
    return amount ? formatCurrency(Math.max(0, amount - total)) : 'S/0.00';
  }, [receivedAmount, total]);

  const handleQuantityChange = (id, nextValue) => {
    setProducts((current) =>
      current.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(0, nextValue) } : item
      )
    );
  };

  const handleFinalizeSale = async () => {
    const saleItems = products.filter((product) => product.quantity > 0);
    if (!saleItems.length || total <= 0 || !selectedClient) return;

    const selectedClientData = clients.find((client) => client.id === selectedClient);
    const clienteNombre = selectedClientData ? selectedClientData.name : '';

    await addInvoice({
      cliente: clienteNombre,
      fecha: new Date().toLocaleDateString('es-PE'),
      date: new Date().toISOString(),
      total: formatCurrency(total),
      estado: 'Pagada',
      items: saleItems.map(({ name, sku, price, quantity }) => ({ name, sku, price, quantity }))
    });

    setProducts((current) => current.map((item) => ({ ...item, quantity: 0 })));
    setReceivedAmount('');
    setProductSearch('');
  };

  return (
    <div className="ventas-page">
      <Sidebar />
      <main className="ventas-main">
        <div className="page-header">
          <div>
            <p className="page-meta">Ventas / Nueva venta</p>
            <h1>Registrar nueva venta</h1>
          </div>
        </div>

        <div className="ventas-grid">
          <section className="ventas-panel ventas-panel--wide">
            <div className="ventas-panel__header">
              <div>
                <h2>Productos en la venta</h2>
                <p>Busca, selecciona y ajusta la cantidad de productos.</p>
              </div>
              <div className="ventas-panel__search">
                <SearchBar
                  placeholder="Buscar producto o SKU"
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="ventas-table-wrapper">
              <table className="ventas-table">
                <thead>
                  <tr>
                    <th>Producto</th>
                    <th>SKU</th>
                    <th>Precio</th>
                    <th>Cantidad</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((product) => (
                    <tr
                      key={product.id}
                      className={product.id === selectedProductId ? 'ventas-table__row--active' : ''}
                      onClick={() => setSelectedProductId(product.id)}
                    >
                      <td>{product.name}</td>
                      <td>{product.sku}</td>
                      <td>{formatCurrency(product.price)}</td>
                      <td>
                        <QuantityControl
                          value={product.quantity}
                          onDecrease={() => handleQuantityChange(product.id, product.quantity - 1)}
                          onIncrease={() => handleQuantityChange(product.id, product.quantity + 1)}
                        />
                      </td>
                      <td>{formatCurrency(product.price * product.quantity)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <aside className="ventas-panel ventas-panel--narrow">
            <div className="ventas-card ventas-card--customer">
              <div className="ventas-card__header">
                <div>
                  <h2>Cliente</h2>
                  <p>Selecciona el cliente para esta venta.</p>
                </div>
              </div>
              <div className="ventas-card__field">
                <select value={selectedClient} onChange={(e) => setSelectedClient(e.target.value)}>
                  {clientOptions.length ? (
                    clientOptions.map((client) => (
                      <option key={client.id} value={client.id}>
                        {client.name}
                      </option>
                    ))
                  ) : (
                    <option value="">No hay clientes registrados</option>
                  )}
                </select>
              </div>
            </div>

            <div className="ventas-card ventas-card--info">
              <div className="ventas-card__pill">Factura inmediata</div>
              <div className="ventas-card__meta-row">
                <div>
                  <span>Vendedor</span>
                  <strong>María López</strong>
                </div>
                <div>
                  <span>Fecha</span>
                  <strong>{new Date().toLocaleDateString('es-PE')}</strong>
                </div>
              </div>
              <div className="ventas-card__meta-row">
                <div>
                  <span>Estado</span>
                  <strong>En progreso</strong>
                </div>
                <div>
                  <span>No. nota</span>
                  <strong>NV-4509</strong>
                </div>
              </div>
            </div>

            <SalesSummary
              subtotal={formatCurrency(subtotal)}
              igv={formatCurrency(igv)}
              discount={formatCurrency(discount)}
              total={formatCurrency(total)}
            />
            <PaymentCard
              paymentMethod={paymentMethod}
              setPaymentMethod={setPaymentMethod}
              receivedAmount={receivedAmount}
              setReceivedAmount={setReceivedAmount}
              changeAmount={changeAmount}
            />

            <div className="ventas-actions">
              <button className="primary-button" onClick={handleFinalizeSale}>
                Finalizar venta
              </button>
              <button className="secondary-button">Cancelar</button>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default Ventas;
