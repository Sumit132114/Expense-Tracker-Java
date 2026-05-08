import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Receipt, Target, Settings, LogOut, User, Wallet } from 'lucide-react';

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <aside className="glass" style={{ width: 'var(--sidebar-width)', height: '100vh', position: 'fixed', left: 0, top: 0, borderRadius: 0, borderTop: 'none', borderLeft: 'none', borderBottom: 'none', padding: '30px 20px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px', padding: '0 10px' }}>
          <div style={{ width: '40px', height: '40px', background: 'var(--primary)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Wallet color="white" size={24} />
          </div>
          <span style={{ fontSize: '20px', fontWeight: '700', letterSpacing: '-0.5px' }}>Expensy</span>
        </div>

        <nav style={{ flex: 1 }}>
          <ul style={{ listStyle: 'none' }}>
            <li style={{ marginBottom: '10px' }}>
              <NavLink to="/" className={({ isActive }) => `btn ${isActive ? 'btn-primary' : 'btn-outline'}`} style={{ width: '100%', justifyContent: 'flex-start' }}>
                <LayoutDashboard size={20} /> Dashboard
              </NavLink>
            </li>
            <li style={{ marginBottom: '10px' }}>
              <NavLink to="/expenses" className={({ isActive }) => `btn ${isActive ? 'btn-primary' : 'btn-outline'}`} style={{ width: '100%', justifyContent: 'flex-start' }}>
                <Receipt size={20} /> Expenses
              </NavLink>
            </li>
            <li style={{ marginBottom: '10px' }}>
              <NavLink to="/budgets" className={({ isActive }) => `btn ${isActive ? 'btn-primary' : 'btn-outline'}`} style={{ width: '100%', justifyContent: 'flex-start' }}>
                <Target size={20} /> Budgets
              </NavLink>
            </li>
          </ul>
        </nav>

        <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', padding: '0 10px' }}>
            <div style={{ width: '35px', height: '35px', background: 'var(--card-dark)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <User size={18} />
            </div>
            <div style={{ overflow: 'hidden' }}>
              <p style={{ fontSize: '14px', fontWeight: '600', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.username}</p>
              <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Free Plan</p>
            </div>
          </div>
          <button onClick={handleLogout} className="btn btn-outline" style={{ width: '100%', justifyContent: 'flex-start', color: 'var(--danger)', borderColor: 'transparent' }}>
            <LogOut size={20} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ marginLeft: 'var(--sidebar-width)', flex: 1, padding: '40px' }}>
        <header style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '28px', fontWeight: '700' }}>
              {window.location.pathname === '/' ? 'Dashboard' : 
               window.location.pathname === '/expenses' ? 'Expenses' : 'Budgets'}
            </h2>
            <p style={{ color: 'var(--text-muted)' }}>Welcome back, {user?.username}!</p>
          </div>
          <div style={{ display: 'flex', gap: '15px' }}>
            <button className="btn btn-outline"><Settings size={20} /></button>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
};

export default Layout;
