import React from 'react';
import { 
  LayoutDashboard, 
  ArrowLeftRight, 
  BarChart3, 
  Settings, 
  User, 
  ShieldCheck, 
  ChevronLeft, 
  ChevronRight,
  LogOut,
  CreditCard
} from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';

export const Sidebar: React.FC = () => {
  const { isSidebarOpen, setSidebarOpen, role } = useDashboard();

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: ArrowLeftRight, label: 'Transactions', path: '/transactions' },
    { icon: BarChart3, label: 'Analytics', path: '/analytics' },
    { icon: CreditCard, label: 'Cards', path: '/cards' },
  ];

  const adminItems = [
    { icon: ShieldCheck, label: 'Audit Log', path: '/audit' },
    { icon: User, label: 'User Management', path: '/users' },
  ];

  const bottomItems = [
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <motion.aside 
      className={`sidebar-container ${!isSidebarOpen ? 'collapsed' : ''}`}
      initial={false}
      animate={{ width: isSidebarOpen ? 280 : 80 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      {/* Branding */}
      <div style={{ 
        padding: '2rem 1.5rem', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: isSidebarOpen ? 'space-between' : 'center',
        borderBottom: '1px solid var(--border-subtle)',
        marginBottom: '1rem'
      }}>
        {isSidebarOpen ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ background: 'var(--primary-600)', color: 'white', padding: '0.5rem', borderRadius: '10px' }}>
              <ShieldCheck size={20} />
            </div>
            <h1 style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.02em' }}>ZORVYN</h1>
          </div>
        ) : (
          <div style={{ background: 'var(--primary-600)', color: 'white', padding: '0.5rem', borderRadius: '10px' }}>
             <ShieldCheck size={20} />
          </div>
        )}
        
        {isSidebarOpen && (
          <button 
            onClick={() => setSidebarOpen(false)}
            className="btn-icon"
            style={{ padding: '0.25rem' }}
          >
            <ChevronLeft size={18} />
          </button>
        )}
      </div>

      {!isSidebarOpen && (
        <button 
          onClick={() => setSidebarOpen(true)}
          className="btn-icon"
          style={{ margin: '1rem auto' }}
        >
          <ChevronRight size={18} />
        </button>
      )}

      {/* Main Nav */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <p style={{ 
          margin: '1.5rem 1.5rem 0.5rem', 
          fontSize: '11px', 
          fontWeight: 700, 
          color: 'var(--text-muted)', 
          textTransform: 'uppercase',
          display: isSidebarOpen ? 'block' : 'none'
        }}>
          Overview
        </p>
        {navItems.map((item) => (
          <NavLink 
            key={item.path} 
            to={item.path} 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            title={item.label}
            style={{ textDecoration: 'none' }}
          >
            <item.icon size={20} />
            {isSidebarOpen && <span>{item.label}</span>}
          </NavLink>
        ))}

        {role === 'admin' && (
          <>
            <p style={{ 
              margin: '2rem 1.5rem 0.5rem', 
              fontSize: '11px', 
              fontWeight: 700, 
              color: 'var(--text-muted)', 
              textTransform: 'uppercase',
              display: isSidebarOpen ? 'block' : 'none'
            }}>
              Administration
            </p>
            {adminItems.map((item) => (
              <NavLink 
                key={item.path} 
                to={item.path} 
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                title={item.label}
                style={{ textDecoration: 'none' }}
              >
                <item.icon size={20} strokeWidth={2} />
                {isSidebarOpen && <span>{item.label}</span>}
              </NavLink>
            ))}
          </>
        )}
      </div>

      {/* Bottom Nav */}
      <div style={{ paddingBottom: '2rem', borderTop: '1px solid var(--border-subtle)' }}>
        {bottomItems.map((item) => (
          <NavLink 
            key={item.path} 
            to={item.path} 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            title={item.label}
            style={{ textDecoration: 'none' }}
          >
            <item.icon size={20} strokeWidth={2} />
            {isSidebarOpen && <span>{item.label}</span>}
          </NavLink>
        ))}
        
        <div className="nav-item" onClick={() => {}} title="Log Out">
          <LogOut size={20} />
          {isSidebarOpen && <span>Log Out</span>}
        </div>
      </div>
    </motion.aside>
  );
};
