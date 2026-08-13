import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Sparkles, CheckCircle2, ArrowRight, UserCheck, ShieldAlert, Lock, Mail } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const LandingPage = () => {
  const { login, DEMO_USERS } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('student@campusfix.com');
  const [password, setPassword] = useState('password123');
  const [role, setRole] = useState('student');

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    login(email, password, role);
    navigate(role === 'admin' ? '/admin' : '/student');
  };

  const handleDemoClick = (demoRole) => {
    if (demoRole === 'admin') {
      login(DEMO_USERS.admin.email, 'admin123', 'admin');
      navigate('/admin');
    } else {
      login(DEMO_USERS.student.email, 'student123', 'student');
      navigate('/student');
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc', display: 'flex', flexDirection: 'column' }}>
      
      {/* Top Header */}
      <header style={{
        height: '72px',
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e2e8f0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 2rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            backgroundColor: '#2563eb',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            fontWeight: 800,
            fontSize: '1.25rem',
            boxShadow: '0 4px 6px -1px rgba(37, 99, 235, 0.3)'
          }}>
            CF
          </div>
          <div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em' }}>
              CampusFix
            </div>
            <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>
              Campus Complaint & Service Tracker
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={() => handleDemoClick('student')} className="btn btn-secondary btn-sm">
            Demo Student
          </button>
          <button onClick={() => handleDemoClick('admin')} className="btn btn-primary btn-sm">
            Demo Admin
          </button>
        </div>
      </header>

      {/* Main Hero & Form Split */}
      <main style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2.5rem 1.5rem',
        maxWidth: '1200px',
        margin: '0 auto',
        width: '100%'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '3rem',
          alignItems: 'center',
          width: '100%'
        }}>
          
          {/* Left Column: Product Value Proposition */}
          <div>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.35rem 0.85rem',
              backgroundColor: '#eff6ff',
              color: '#2563eb',
              borderRadius: '9999px',
              fontSize: '0.8rem',
              fontWeight: 700,
              marginBottom: '1.25rem'
            }}>
              <Sparkles size={14} />
              <span>Next-Gen Campus SaaS Platform</span>
            </div>

            <h1 style={{
              fontSize: '2.5rem',
              fontWeight: 800,
              color: '#0f172a',
              lineHeight: 1.15,
              marginBottom: '1rem',
              letterSpacing: '-0.03em'
            }}>
              Report. Track. Resolve.
            </h1>

            <p style={{
              fontSize: '1.05rem',
              color: '#475569',
              lineHeight: 1.6,
              marginBottom: '2rem',
              maxWidth: '480px'
            }}>
              Streamline facility maintenance, Wi-Fi issues, lab equipment repairs, and classroom requests with real-time updates and automated campus tracking.
            </p>

            {/* Bullet features */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '2rem' }}>
              {[
                'Instant ticket generation for Wi-Fi, Labs & Hostels',
                'Real-time status updates & resolution timeline',
                'Centralized admin operations & operational analytics'
              ].map((feat, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <div style={{ width: '22px', height: '22px', borderRadius: '50%', backgroundColor: '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#16a34a' }}>
                    <CheckCircle2 size={14} />
                  </div>
                  <span style={{ fontSize: '0.925rem', fontWeight: 600, color: '#334155' }}>{feat}</span>
                </div>
              ))}
            </div>

            {/* Quick Demo Access Bar */}
            <div className="card" style={{ padding: '1rem 1.25rem', backgroundColor: '#ffffff', borderColor: '#cbd5e1' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Instant Quick Demo Login
              </span>
              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.6rem' }}>
                <button
                  type="button"
                  onClick={() => handleDemoClick('student')}
                  className="btn btn-secondary btn-sm"
                  style={{ flex: 1, justifyContent: 'center' }}
                >
                  <UserCheck size={14} />
                  <span>Student Portal</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDemoClick('admin')}
                  className="btn btn-secondary btn-sm"
                  style={{ flex: 1, justifyContent: 'center' }}
                >
                  <ShieldAlert size={14} />
                  <span>Admin Dashboard</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: SaaS Login Form Card */}
          <div className="card" style={{ padding: '2.25rem', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.08)' }}>
            <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a' }}>Sign In to CampusFix</h2>
              <p style={{ fontSize: '0.875rem', color: '#64748b', marginTop: '0.3rem' }}>
                Select your role and log into your portal account
              </p>
            </div>

            <form onSubmit={handleLoginSubmit}>
              
              {/* Role Radio Group */}
              <div className="form-group">
                <label className="form-label">Select User Role</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <button
                    type="button"
                    onClick={() => {
                      setRole('student');
                      setEmail('student@campusfix.com');
                    }}
                    style={{
                      padding: '0.65rem',
                      borderRadius: '10px',
                      border: `2px solid ${role === 'student' ? '#2563eb' : '#e2e8f0'}`,
                      backgroundColor: role === 'student' ? '#eff6ff' : '#ffffff',
                      color: role === 'student' ? '#1d4ed8' : '#64748b',
                      fontWeight: 700,
                      fontSize: '0.875rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.4rem'
                    }}
                  >
                    <UserCheck size={16} />
                    Student
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setRole('admin');
                      setEmail('admin@campusfix.com');
                    }}
                    style={{
                      padding: '0.65rem',
                      borderRadius: '10px',
                      border: `2px solid ${role === 'admin' ? '#2563eb' : '#e2e8f0'}`,
                      backgroundColor: role === 'admin' ? '#eff6ff' : '#ffffff',
                      color: role === 'admin' ? '#1d4ed8' : '#64748b',
                      fontWeight: 700,
                      fontSize: '0.875rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.4rem'
                    }}
                  >
                    <ShieldAlert size={16} />
                    Admin
                  </button>
                </div>
              </div>

              {/* Email Input */}
              <div className="form-group">
                <label className="form-label">Campus Email Address</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="form-input"
                    style={{ paddingLeft: '2.4rem' }}
                  />
                  <Mail size={16} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                </div>
              </div>

              {/* Password Input */}
              <div className="form-group">
                <label className="form-label">Password</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="form-input"
                    style={{ paddingLeft: '2.4rem' }}
                  />
                  <Lock size={16} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="btn btn-primary btn-lg"
                style={{ width: '100%', marginTop: '0.5rem' }}
              >
                <span>Continue as {role === 'admin' ? 'Administrator' : 'Student'}</span>
                <ArrowRight size={18} />
              </button>
            </form>

            <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid #f1f5f9', fontSize: '0.775rem', color: '#64748b', textAlign: 'center' }}>
              Test Credentials: <strong>student@campusfix.com</strong> | <strong>admin@campusfix.com</strong>
            </div>

          </div>

        </div>
      </main>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid #e2e8f0', backgroundColor: '#ffffff', padding: '1rem 2rem', textAlign: 'center', fontSize: '0.8rem', color: '#64748b' }}>
        CampusFix © 2026 – Campus Operations & Complaint Management System
      </footer>

    </div>
  );
};
