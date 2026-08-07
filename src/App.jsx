import AppRouter from './router/AppRouter.jsx';
import { ClientsProvider } from './contexts/ClientsContext.jsx';
import { InventoryProvider } from './contexts/InventoryContext.jsx';
import { InvoiceProvider } from './contexts/InvoiceContext.jsx';
import { ToastProvider } from './contexts/ToastContext.jsx';
import './styles/global.css';
import './styles/login.css';
import './components/Sidebar/Sidebar.css';
import './components/DashboardCard/DashboardCard.css';
import './components/SalesTable/SalesTable.css';
import './pages/Dashboard/Dashboard.css';

function App() {
  return (
    <ToastProvider>
      <InventoryProvider>
        <ClientsProvider>
          <InvoiceProvider>
            <AppRouter />
          </InvoiceProvider>
        </ClientsProvider>
      </InventoryProvider>
    </ToastProvider>
  );
}

export default App;
