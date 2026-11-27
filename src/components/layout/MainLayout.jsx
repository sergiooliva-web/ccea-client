import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutGrid,
  Monitor,
  Building2,
  Users,
  Wrench,
  BarChart3,
  CheckCircle2,
  ShieldCheck,
  LogOut,
} from 'lucide-react';
import { useAuth, ROLE_LABELS } from '../../context/AuthContext';

export default function MainLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="layout-wrapper">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon-box">
            <LayoutGrid size={20} color="#ffffff" />
          </div>
          <div>
            <div className="brand-title">УКТВУ-аудиторий</div>
            <div className="brand-subtitle">Учет техники в вузе</div>
          </div>
        </div>

        <div className="sidebar-section-label">РАБОЧЕЕ ПРОСТРАНСТВО</div>

        <nav className="sidebar-nav">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'side-link active' : 'side-link')}>
            <Monitor size={18} />
            <span>Реестр техники</span>
          </NavLink>
          <NavLink to="/rooms" className={({ isActive }) => (isActive ? 'side-link active' : 'side-link')}>
            <Building2 size={18} />
            <span>Аудитории</span>
          </NavLink>
          <NavLink to="/responsibles" className={({ isActive }) => (isActive ? 'side-link active' : 'side-link')}>
            <Users size={18} />
            <span>Ответственные лица</span>
          </NavLink>
          <NavLink to="/repairs" className={({ isActive }) => (isActive ? 'side-link active' : 'side-link')}>
            <Wrench size={18} />
            <span>Ремонты</span>
          </NavLink>
          <NavLink to="/analytics" className={({ isActive }) => (isActive ? 'side-link active' : 'side-link')}>
            <BarChart3 size={18} />
            <span>Аналитика и отчеты</span>
          </NavLink>
        </nav>

        <div className="sidebar-bottom">
          <div className="control-card">
            <div className="control-header">
              <CheckCircle2 size={16} color="#2563eb" />
              <span>Данные под контролем</span>
            </div>
            <p className="control-text">
              Единый реестр оборудования
            </p>
          </div>

          {user && (
            <div className="user-profile-box">
              <div className="user-avatar">
                <ShieldCheck size={20} color="#64748b" />
              </div>
              <div className="user-meta">
                <div className="user-role-title">{user.fullName}</div>
                <div className="user-role-sub">{ROLE_LABELS[user.role]}</div>
              </div>
              <button onClick={handleLogout} className="icon-btn" title="Выйти">
                <LogOut size={18} />
              </button>
            </div>
          )}
        </div>
      </aside>

      <div className="main-area">
        <main className="content-area">
          <Outlet />
        </main>

        <footer className="app-footer">
          <span>УКТВУ-аудиторий • Система учета компьютерной техники</span>
          <span>Последняя синхронизация: сегодня, 09:41</span>
        </footer>
      </div>
    </div>
  );
}
