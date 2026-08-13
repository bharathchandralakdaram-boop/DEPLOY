import React from 'react';
import { Loader2, Inbox, CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useComplaints } from '../context/ComplaintContext';

export const LoadingSpinner = ({ message = 'Loading details...' }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '3rem 1rem' }}>
    <Loader2 size={36} style={{ color: '#2563eb', animation: 'spin 1s linear infinite' }} />
    <p style={{ marginTop: '0.75rem', fontSize: '0.9rem', color: '#64748b', fontWeight: 500 }}>{message}</p>
    <style>{`
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `}</style>
  </div>
);

export const EmptyState = ({ title = 'No complaints found', description = 'There are no items matching your criteria at this moment.', action }) => (
  <div style={{
    textAlign: 'center',
    padding: '3.5rem 1.5rem',
    background: '#ffffff',
    borderRadius: '16px',
    border: '1px border-dashed #cbd5e1',
    margin: '1.5rem 0'
  }}>
    <div style={{
      width: '64px',
      height: '64px',
      borderRadius: '50%',
      backgroundColor: '#f1f5f9',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 1rem auto',
      color: '#64748b'
    }}>
      <Inbox size={32} />
    </div>
    <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.4rem' }}>{title}</h3>
    <p style={{ fontSize: '0.875rem', color: '#64748b', maxWidth: '420px', margin: '0 auto 1.25rem auto' }}>{description}</p>
    {action && action}
  </div>
);

export const ToastNotification = () => {
  const { toasts, removeToast } = useComplaints();

  if (toasts.length === 0) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: '1.5rem',
      right: '1.5rem',
      zIndex: 9999,
      display: 'flex',
      flexDirection: 'column',
      gap: '0.6rem',
      maxWidth: '380px',
      width: '100%'
    }}>
      {toasts.map(toast => {
        let Icon = CheckCircle2;
        let borderColor = '#22c55e';
        let bgColor = '#f0fdf4';

        if (toast.type === 'error') {
          Icon = AlertCircle;
          borderColor = '#ef4444';
          bgColor = '#fef2f2';
        } else if (toast.type === 'info') {
          Icon = Info;
          borderColor = '#3b82f6';
          bgColor = '#eff6ff';
        }

        return (
          <div key={toast.id} className="animate-fade-in" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.85rem 1rem',
            backgroundColor: bgColor,
            borderLeft: `4px solid ${borderColor}`,
            borderRadius: '10px',
            boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
            color: '#1e293b',
            fontSize: '0.875rem',
            fontWeight: 500
          }}>
            <Icon size={20} style={{ color: borderColor, flexShrink: 0 }} />
            <span style={{ flex: 1 }}>{toast.message}</span>
            <button onClick={() => removeToast(toast.id)} style={{ color: '#94a3b8', padding: '2px' }}>
              <X size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
};
