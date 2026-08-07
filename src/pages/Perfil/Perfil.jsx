import { useState } from 'react';
import { Lock, Pencil } from 'lucide-react';
import Sidebar from '../../components/Sidebar/Sidebar';
import PrimaryButton from '../../components/PrimaryButton/PrimaryButton';
import { getCurrentUser, setCurrentUser } from '../../services/authService.js';
import './Perfil.css';

function Perfil() {
  const [isEditingInfo, setIsEditingInfo] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const storedUser = getCurrentUser() || { name: 'admin', email: 'admin', role: 'Administrador', password: 'admin123' };
  const [currentUser, setCurrentUserState] = useState(storedUser);

  const getNameParts = (name) => {
    const parts = name?.trim().split(' ') || [];
    return {
      nombre: parts.length > 1 ? parts.slice(0, -1).join(' ') : parts[0] || '',
      apellido: parts.length > 1 ? parts.slice(-1)[0] : ''
    };
  };

  const initialName = getNameParts(currentUser.name);
  const [profile, setProfile] = useState({
    nombre: initialName.nombre || 'Admin',
    apellido: initialName.apellido || '',
    correo: currentUser?.email ?? 'admin',
    telefono: currentUser?.telefono ?? '',
    rol: currentUser?.role ?? 'Administrador'
  });
  const [passwordData, setPasswordData] = useState({
    actual: '',
    nueva: '',
    confirmar: ''
  });

  const handleInfoChange = (field, value) => {
    setProfile((current) => ({ ...current, [field]: value }));
  };

  const handlePasswordChange = (field, value) => {
    setPasswordData((current) => ({ ...current, [field]: value }));
  };

  const handleSaveInfo = () => {
    setStatusMessage('');
    setErrorMessage('');

    if (!profile.nombre.trim() || !profile.correo.trim()) {
      setErrorMessage('Nombre y correo son obligatorios.');
      return;
    }

    const updatedUser = {
      ...currentUser,
      name: `${profile.nombre} ${profile.apellido}`.trim(),
      email: profile.correo,
      role: profile.rol,
      telefono: profile.telefono
    };

    setCurrentUser(updatedUser);
    setCurrentUserState(updatedUser);
    setIsEditingInfo(false);
    setStatusMessage('Información personal actualizada correctamente.');
  };

  const handleUpdatePassword = () => {
    setStatusMessage('');
    setErrorMessage('');

    if (!passwordData.actual || !passwordData.nueva || !passwordData.confirmar) {
      setErrorMessage('Todos los campos de contraseña son obligatorios.');
      return;
    }

    if (passwordData.actual !== currentUser.password) {
      setErrorMessage('Contraseña actual incorrecta.');
      return;
    }

    if (passwordData.nueva.length < 6) {
      setErrorMessage('La nueva contraseña debe tener al menos 6 caracteres.');
      return;
    }

    if (passwordData.nueva !== passwordData.confirmar) {
      setErrorMessage('Las contraseñas no coinciden.');
      return;
    }

    const updatedUser = {
      ...currentUser,
      password: passwordData.nueva
    };

    setCurrentUser(updatedUser);
    setCurrentUserState(updatedUser);
    setPasswordData({ actual: '', nueva: '', confirmar: '' });
    setStatusMessage('Contraseña actualizada correctamente.');
  };

  return (
    <div className="perfil-page">
      <Sidebar />
      <main className="perfil-main">
        <div className="perfil-header">
          <h1>Mi Perfil</h1>
          <p>Administra tu información personal y la seguridad de tu cuenta.</p>
          {statusMessage && <p className="perfil-status">{statusMessage}</p>}
          {errorMessage && <p className="perfil-error">{errorMessage}</p>}
        </div>

        <div className="perfil-grid">
          <article className="perfil-card">
            <div className="perfil-card__header">
              <div className="perfil-card__icon">
                <Pencil size={20} />
              </div>
              <div className="perfil-card__title">
                <h2>Información personal</h2>
                <p>Datos de tu cuenta visibles en el sistema.</p>
              </div>
            </div>
            <div className="perfil-card__body">
              <div className="perfil-card__field">
                <label>Nombre</label>
                <input
                  type="text"
                  value={profile.nombre}
                  readOnly={!isEditingInfo}
                  onChange={(e) => handleInfoChange('nombre', e.target.value)}
                />
              </div>
              <div className="perfil-card__field">
                <label>Apellido</label>
                <input
                  type="text"
                  value={profile.apellido}
                  readOnly={!isEditingInfo}
                  onChange={(e) => handleInfoChange('apellido', e.target.value)}
                />
              </div>
              <div className="perfil-card__field">
                <label>Correo electrónico</label>
                <input
                  type="email"
                  value={profile.correo}
                  readOnly={!isEditingInfo}
                  onChange={(e) => handleInfoChange('correo', e.target.value)}
                />
              </div>
              <div className="perfil-card__field">
                <label>Teléfono</label>
                <input
                  type="tel"
                  value={profile.telefono}
                  readOnly={!isEditingInfo}
                  onChange={(e) => handleInfoChange('telefono', e.target.value)}
                />
              </div>
              <div className="perfil-card__field">
                <label>Rol</label>
                <input type="text" value={profile.rol} readOnly />
              </div>
              <div className="perfil-card__actions">
                {isEditingInfo ? (
                  <div className="perfil-action-row">
                    <PrimaryButton icon={<Pencil size={18} />} onClick={handleSaveInfo}>
                      Guardar cambios
                    </PrimaryButton>
                    <PrimaryButton onClick={() => {
                      const savedName = getNameParts(currentUser.name);
                      setProfile({
                        nombre: savedName.nombre || 'Admin',
                        apellido: savedName.apellido || '',
                        correo: currentUser.email,
                        telefono: currentUser.telefono || '',
                        rol: currentUser.role || 'Administrador'
                      });
                      setErrorMessage('');
                      setStatusMessage('Edición cancelada.');
                      setIsEditingInfo(false);
                    }}>
                      Cancelar
                    </PrimaryButton>
                  </div>
                ) : (
                  <PrimaryButton icon={<Pencil size={18} />} onClick={() => setIsEditingInfo(true)}>
                    Editar información
                  </PrimaryButton>
                )}
              </div>
            </div>
          </article>

          <article className="perfil-card">
            <div className="perfil-card__header">
              <div className="perfil-card__icon">
                <Lock size={20} />
              </div>
              <div className="perfil-card__title">
                <h2>Cambiar contraseña</h2>
                <p>Mantén tu cuenta segura con una contraseña actualizada.</p>
              </div>
            </div>
            <div className="perfil-card__body">
              <div className="perfil-card__field">
                <label>Contraseña actual</label>
                <input
                  type="password"
                  value={passwordData.actual}
                  placeholder="Ingrese contraseña actual"
                  onChange={(e) => handlePasswordChange('actual', e.target.value)}
                />
              </div>
              <div className="perfil-card__field">
                <label>Nueva contraseña</label>
                <input
                  type="password"
                  value={passwordData.nueva}
                  placeholder="Ingrese nueva contraseña"
                  onChange={(e) => handlePasswordChange('nueva', e.target.value)}
                />
              </div>
              <div className="perfil-card__field">
                <label>Confirmar contraseña</label>
                <input
                  type="password"
                  value={passwordData.confirmar}
                  placeholder="Confirma la contraseña"
                  onChange={(e) => handlePasswordChange('confirmar', e.target.value)}
                />
              </div>
              <div className="perfil-card__actions">
                <PrimaryButton icon={<Lock size={18} />} onClick={handleUpdatePassword}>
                  Actualizar contraseña
                </PrimaryButton>
              </div>
            </div>
          </article>

        </div>
      </main>
    </div>
  );
}

export default Perfil;
