import React from 'react';

export const DashboardCard = ({ title, value, icon: Icon, color = '#2563eb', bg = '#eff6ff', description }) => {
  return (
    <div className="card card-interactive" style={{ padding: '1.25rem 1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
        <div>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.02em' }}>
            {title}
          </span>
          <div style={{ fontSize: '1.85rem', fontWeight: 800, color: '#0f172a', marginTop: '0.2rem', lineHeight: 1.1 }}>
            {value}
          </div>
        </div>
        <div style={{
          width: '46px',
          height: '46px',
          borderRadius: '12px',
          backgroundColor: bg,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: color
        }}>
          <Icon size={24} />
        </div>
      </div>
      {description && (
        <div style={{ fontSize: '0.8rem', color: '#64748b', borderTop: '1px solid #f1f5f9', paddingTop: '0.6rem', marginTop: '0.4rem' }}>
          {description}
        </div>
      )}
    </div>
  );
};
