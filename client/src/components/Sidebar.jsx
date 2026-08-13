import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  PlusCircle, 
  ListFilter, 
  User, 
  CheckSquare, 
  BarChart3, 
  ShieldCheck, 
  X 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Sidebar = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  const studentNavItems = [
    { label: 'Dashboard', path: '/student', icon: LayoutDashboard },
    { label: 'Submit Complaint', path: '/student/submit', icon: PlusCircle },
    { label: 'My Complaints', path: '/student/complaints', icon: ListFilter },
    { label: 'Student Profile', path: '/student/profile', icon: User }
  ];

  const adminNavItems = [
    { label: 'Admin Dashboard', path: '/admin', icon: LayoutDashboard },
    { label: 'Manage Complaints', path: '/admin/complaints', icon: CheckSquare },
    { label: 'Analytics', path: '/admin/analytics', icon: BarChart3 }
  ];

  const navItems = isAdmin ? adminNavItems : studentNavItems;

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.4)',
            zIndex: 150
          }}
        />
      )}

      <aside className={`sidebar-container ${isOpen ? 'open' : ''}`} style={{
        width: '260px',
        backgroundColor: '#ffffff',
        borderRight: '1px solid #e2e8f0',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '1.5rem 1rem',
        transition: 'transform 0.3s ease',
        zIndex: 200
      }}>
        <div>
          {/* Mobile Header Close */}
          <div style={{ display: 'none', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }} className="mobile-close-bar">
            <span style={{ fontWeight: 700, fontSize: '0.9rem', color: '#64748b' }}>MENU</span>
            <button onClick={onClose} style={{ color: '#64748b' }}><X size={20} /></button>
          </div>

          <div style={{ padding: '0 0.75rem 1rem 0.75rem' }}>
            <span style={{ fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase', color: '#94a3b8', letterSpacing: '0.08em' }}>
              {isAdmin ? 'ADMIN CONSOLE' : 'STUDENT PORTAL'}
            </span>
          </div>

          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/student' || item.path === '/admin'}
                  onClick={onClose}
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer Info */}
        <div style={{
          padding: '1rem',
          backgroundColor: '#f8fafc',
          borderRadius: '12px',
          border: '1px solid #f1f5f9'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
            <ShieldCheck size={16} style={{ color: '#2563eb' }} />
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0f172a' }}>
              CampusFix v1.0
            </span>
          </div>
          <p style={{ fontSize: '0.725rem', color: '#64748b' }}>
            College Service & Complaint Operations Platform
          </p>
        </div>
      </aside>

      <style>{`
        .sidebar-link {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.7rem 0.9rem;
          border-radius: 10px;
          font-size: 0.9rem;
          font-weight: 600;
          color: #475569;
          transition: all 0.2s ease;
        }

        .sidebar-link:hover {
          background-color: #f1f5f9;
          color: #0f172a;
        }

        .sidebar-link.active {
          background-color: #eff6ff;
          color: #2563eb;
        }

        @media (max-width: 768px) {
          .sidebar-container {
            position: fixed;
            top: 0;
            bottom: 0;
            left: 0;
            transform: translateX(-100%);
          }

          .sidebar-container.open {
            transform: translateX(0);
          }

          .mobile-close-bar {
            display: flex !important;
          }
        }
      `}</style>
    </>
  );
};
