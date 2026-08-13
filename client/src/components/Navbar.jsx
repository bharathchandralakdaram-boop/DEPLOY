import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Shield, User, LogOut, RefreshCw, Menu, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Navbar = ({ onToggleSidebar }) => {
  const { user, logout, switchRole } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleRoleToggle = () => {
    if (user?.role === 'admin') {
      switchRole('student');
      navigate('/student');
    } else {
      switchRole('admin');
      navigate('/admin');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header style={{
      height: '68px',
      backgroundColor: '#ffffff',
      borderBottom: '1px solid #e2e8f0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 1.5rem',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      {/* Brand & Mobile Menu */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button 
          onClick={onToggleSidebar} 
          className="mobile-menu-btn"
          style={{ display: 'none', color: '#475569', padding: '4px' }}
        >
          <Menu size={24} />
        </button>

        <div 
          onClick={() => navigate(user?.role === 'admin' ? '/admin' : '/student')} 
          style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', cursor: 'pointer' }}
        >
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '10px',
            backgroundColor: '#2563eb',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            fontWeight: 800,
            fontSize: '1.2rem',
            boxShadow: '0 4px 6px -1px rgba(37, 99, 235, 0.3)'
          }}>
            CF
          </div>
          <div>
            <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
              CampusFix
            </div>
            <span style={{ fontSize: '0.725rem', color: '#64748b', fontWeight: 600 }}>
              Report. Track. Resolve.
            </span>
          </div>
        </div>
      </div>

      {/* Right Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {/* Demo Switcher Badge Button */}
        <button
          onClick={handleRoleToggle}
          title="Toggle role for testing"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.4rem 0.85rem',
            borderRadius: '9999px',
            backgroundColor: user?.role === 'admin' ? '#f3e8ff' : '#eff6ff',
            color: user?.role === 'admin' ? '#6b21a8' : '#1d4ed8',
            fontSize: '0.8rem',
            fontWeight: 700,
            border: `1px solid ${user?.role === 'admin' ? '#d8b4fe' : '#bfdbfe'}`
          }}
        >
          <Sparkles size={14} />
          <span>Demo Role: <strong>{user?.role === 'admin' ? 'ADMIN' : 'STUDENT'}</strong></span>
          <RefreshCw size={12} style={{ marginLeft: '4px' }} />
        </button>

        {/* User Info Menu */}
        {user && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', borderLeft: '1px solid #e2e8f0', paddingLeft: '1rem' }}>
            <img 
              src={user.avatar} 
              alt={user.name}
              style={{ width: '36px', height: '36px', borderRadius: '50%', border: '2px solid #e2e8f0' }}
            />
            <div className="user-details-text" style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#0f172a', lineHeight: 1.2 }}>
                {user.name}
              </span>
              <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
                {user.role === 'admin' ? 'Administrator' : 'Student'}
              </span>
            </div>

            <button 
              onClick={handleLogout}
              title="Logout"
              style={{
                color: '#64748b',
                padding: '0.4rem',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'background 0.2s, color 0.2s'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#f1f5f9'; e.currentTarget.style.color = '#ef4444'; }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#64748b'; }}
            >
              <LogOut size={18} />
            </button>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .mobile-menu-btn { display: flex !important; }
          .user-details-text { display: none !important; }
        }
      `}</style>
    </header>
  );
};
