import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, GraduationCap, Building2, Calendar, LogOut, CheckSquare } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useComplaints } from '../../context/ComplaintContext';

export const StudentProfile = () => {
  const { user, logout } = useAuth();
  const { complaints } = useComplaints();
  const navigate = useNavigate();

  const myComplaintsCount = complaints.filter(
    c => c.submittedBy === user?.email || c.submittedBy === 'student@campusfix.com'
  ).length;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="page-wrapper animate-fade-in" style={{ maxWidth: '800px' }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Student Profile</h1>
          <p className="page-subtitle">Personal information and student account credentials</p>
        </div>
      </div>

      <div className="card" style={{ padding: '2rem' }}>
        
        {/* User Top Card */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem', pb: '1.5rem', borderBottom: '1px solid #f1f5f9', flexWrap: 'wrap' }}>
          <img
            src={user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex'}
            alt={user?.name}
            style={{ width: '84px', height: '84px', borderRadius: '50%', border: '3px solid #2563eb', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
          />

          <div style={{ flex: 1 }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a' }}>{user?.name || 'Alex Mercer'}</h2>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#2563eb', backgroundColor: '#eff6ff', padding: '3px 10px', borderRadius: '9999px', display: 'inline-block', marginTop: '0.25rem' }}>
              Student Account
            </span>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0f172a' }}>{myComplaintsCount}</div>
            <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>Reported Issues</span>
          </div>
        </div>

        {/* Details Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          
          <div style={{ backgroundColor: '#f8fafc', padding: '1rem 1.25rem', borderRadius: '12px', border: '1px solid #f1f5f9' }}>
            <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>Campus Email</span>
            <div style={{ fontSize: '0.925rem', fontWeight: 700, color: '#0f172a', marginTop: '0.3rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Mail size={16} style={{ color: '#2563eb' }} />
              {user?.email || 'student@campusfix.com'}
            </div>
          </div>

          <div style={{ backgroundColor: '#f8fafc', padding: '1rem 1.25rem', borderRadius: '12px', border: '1px solid #f1f5f9' }}>
            <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>Student Roll ID</span>
            <div style={{ fontSize: '0.925rem', fontWeight: 700, color: '#0f172a', marginTop: '0.3rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <GraduationCap size={16} style={{ color: '#2563eb' }} />
              {user?.studentId || 'STU-2024-8841'}
            </div>
          </div>

          <div style={{ backgroundColor: '#f8fafc', padding: '1rem 1.25rem', borderRadius: '12px', border: '1px solid #f1f5f9' }}>
            <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>Department</span>
            <div style={{ fontSize: '0.925rem', fontWeight: 700, color: '#0f172a', marginTop: '0.3rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Building2 size={16} style={{ color: '#2563eb' }} />
              {user?.department || 'Computer Science & Engineering'}
            </div>
          </div>

          <div style={{ backgroundColor: '#f8fafc', padding: '1rem 1.25rem', borderRadius: '12px', border: '1px solid #f1f5f9' }}>
            <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>Academic Year</span>
            <div style={{ fontSize: '0.925rem', fontWeight: 700, color: '#0f172a', marginTop: '0.3rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Calendar size={16} style={{ color: '#2563eb' }} />
              {user?.year || '3rd Year (Batch 2026)'}
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f1f5f9', paddingTop: '1.5rem' }}>
          <button onClick={() => navigate('/student/complaints')} className="btn btn-secondary">
            <CheckSquare size={16} />
            <span>My Submitted Tickets</span>
          </button>

          <button onClick={handleLogout} className="btn btn-danger">
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>

      </div>
    </div>
  );
};
