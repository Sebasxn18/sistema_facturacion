import { Home, Users, Box, ShoppingCart, FileText, UserCircle2, Menu, LogOut } from 'lucide-react';
import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { getCurrentUser, logoutUser } from '../../services/authService.js';
import './Sidebar.css';
import logo from '../../assets/images/logo.png';
import profile from '../../assets/images/invoice-profile.svg';

const menuItems = [
  { label: 'Inicio', icon: Home, path: '/dashboard' },
  { label: 'Clientes', icon: Users, path: '/clientes' },
  { label: 'Inventario', icon: Box, path: '/inventario' },
  { label: 'Ventas', icon: ShoppingCart, path: '/ventas' },
  { label: 'Facturas', icon: FileText, path: '/facturas' },
  { label: 'Perfil', icon: UserCircle2, path: '/perfil' }
];

function Sidebar() {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const currentUser = getCurrentUser();

  return (
    <aside className={`sidebar ${collapsed ? 'sidebar--collapsed' : ''}`}>
      <div className="sidebar-top">
        <button className="sidebar-toggle" onClick={() => setCollapsed(!collapsed)}>
          <Menu size={20} />
        </button>
        <div className="brand">
          <img src={logo} alt="Sistema De Facturacion logo" />
          <div className="brand-text">
            <strong>Sistema De Facturacion</strong>
            <span>MODO ADMIN</span>
          </div>
        </div>
      </div>
      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.label}
              to={item.path}
              className={({ isActive }) => `sidebar-nav__item ${isActive ? 'active' : ''}`}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
      <div className="sidebar-footer">
        <img src={profile} alt="Admin profile" />
        <div>
          <strong>{currentUser?.name ?? 'Usuario'}</strong>
          <span>{currentUser?.role ?? 'Administrador'}</span>
        </div>
      </div>
      <button className="sidebar-logout" type="button" onClick={() => {
        logoutUser();
        navigate('/login');
      }}>
        <LogOut size={18} />
        <span>Cerrar sesión</span>
      </button>
    </aside>
  );
}

export default Sidebar;
