import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, CreditCard, CalendarDays, BarChart3 } from 'lucide-react';
import { getCurrentUser, setCurrentUser } from '../../services/authService.js';
import '../../styles/login.css';

const loginIllustration = 'https://img.icons8.com/fluency/480/invoice.png';

function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      if (!username.trim() || !password) {
        throw new Error('Usuario y contraseña son obligatorios.');
      }

      const storedUser = getCurrentUser() || {
        name: 'admin',
        email: 'admin',
        role: 'Administrador',
        password: 'admin123'
      };

      if (username !== storedUser.email || password !== storedUser.password) {
        throw new Error('Usuario o contraseña incorrectos.');
      }

      setCurrentUser(storedUser);
      navigate('/dashboard');
    } catch (authError) {
      setError(authError.message || 'Ocurrió un error. Intenta nuevamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="login-page">
      <section className="login-left">
        <div className="login-left__content">
          <div className="illustration-card">
            <img src={loginIllustration} alt="Ilustración de facturación" />
          </div>
          <div className="hero-text">
            <h1>Sistema De Facturacion</h1>
            <p>Gestiona tus ventas, inventarios y facturas de manera fácil y rápida.</p>
          </div>
          <div className="feature-grid">
            <div className="feature-item">
              <span className="feature-icon"><Users size={18} /></span>
              <p>Gestión de clientes</p>
            </div>
            <div className="feature-item">
              <span className="feature-icon"><CreditCard size={18} /></span>
              <p>Control de pagos</p>
            </div>
            <div className="feature-item">
              <span className="feature-icon"><CalendarDays size={18} /></span>
              <p>Facturación eficiente</p>
            </div>
            <div className="feature-item">
              <span className="feature-icon"><BarChart3 size={18} /></span>
              <p>Reportes claros</p>
            </div>
          </div>
        </div>
      </section>

      <section className="login-right">
        <div className="login-card">
          <div className="login-card__header">
            <h2>Bienvenido</h2>
            <p>Inicia sesión para continuar</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            <label>
              Usuario
              <input
                type="text"
                placeholder="admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </label>
            <label>
              Contraseña
              <input
                type="password"
                placeholder="admin123"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>

            {error && <p className="login-error">{error}</p>}

            <button type="submit" className="login-button" disabled={isSubmitting}>
              {isSubmitting ? 'Ingresando...' : 'Iniciar sesión'}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Login;
