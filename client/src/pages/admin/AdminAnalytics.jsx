import React from 'react';
import { BarChart3, CheckCircle2, AlertCircle, Clock, ShieldAlert, PieChart, TrendingUp } from 'lucide-react';
import { useComplaints } from '../../context/ComplaintContext';
import { DashboardCard } from '../../components/DashboardCard';
import { LoadingSpinner } from '../../components/Feedback';

export const AdminAnalytics = () => {
  const { complaints, stats, loading } = useComplaints();

  if (loading) return <LoadingSpinner message="Calculating campus maintenance analytics..." />;

  // Calculate Breakdown Data
  const categories = ['Wi-Fi', 'Classroom', 'Hostel', 'Laboratory', 'Maintenance', 'Cleanliness', 'Electricity', 'Equipment', 'Other'];
  const categoryData = categories.map(cat => ({
    category: cat,
    count: complaints.filter(c => c.category === cat).length
  })).filter(c => c.count > 0);

  const priorities = [
    { name: 'Critical', color: '#dc2626', bg: '#fee2e2', count: complaints.filter(c => c.priority === 'Critical').length },
    { name: 'High', color: '#ea580c', bg: '#ffedd5', count: complaints.filter(c => c.priority === 'High').length },
    { name: 'Medium', color: '#0284c7', bg: '#e0f2fe', count: complaints.filter(c => c.priority === 'Medium').length },
    { name: 'Low', color: '#475569', bg: '#f1f5f9', count: complaints.filter(c => c.priority === 'Low').length }
  ];

  const statuses = [
    { name: 'Submitted', color: '#0284c7', count: complaints.filter(c => c.status === 'Submitted').length },
    { name: 'Pending', color: '#d97706', count: complaints.filter(c => c.status === 'Pending').length },
    { name: 'In Progress', color: '#9333ea', count: complaints.filter(c => c.status === 'In Progress').length },
    { name: 'Resolved', color: '#16a34a', count: complaints.filter(c => c.status === 'Resolved').length }
  ];

  const totalComplaints = stats.total || 1;

  return (
    <div className="page-wrapper animate-fade-in">
      
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Admin Operational Analytics</h1>
          <p className="page-subtitle">
            Performance metrics, ticket distribution breakdowns, and campus SLA resolution efficiency.
          </p>
        </div>
      </div>

      {/* Top Metrics Row */}
      <div className="grid-stats">
        <DashboardCard
          title="Total Complaints"
          value={stats.total}
          icon={BarChart3}
          color="#2563eb"
          bg="#eff6ff"
          description="Cumulative logged tickets"
        />
        <DashboardCard
          title="Resolution Rate"
          value={`${stats.resolutionRate}%`}
          icon={CheckCircle2}
          color="#16a34a"
          bg="#dcfce7"
          description="Percent of tickets resolved"
        />
        <DashboardCard
          title="Critical Share"
          value={stats.critical}
          icon={ShieldAlert}
          color="#dc2626"
          bg="#fee2e2"
          description="Critical priority incidents"
        />
        <DashboardCard
          title="Active Tech Pipeline"
          value={stats.inProgress + stats.pending}
          icon={Clock}
          color="#7c3aed"
          bg="#f3e8ff"
          description="Pending & In-Progress tasks"
        />
      </div>

      {/* Analytics Charts Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.75rem', marginBottom: '2rem' }}>
        
        {/* 1. Complaints by Status Breakdown */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f172a', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <PieChart size={18} style={{ color: '#2563eb' }} />
            Complaints by Status Distribution
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {statuses.map(st => {
              const pct = Math.round((st.count / totalComplaints) * 100);
              return (
                <div key={st.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, color: '#334155', marginBottom: '0.3rem' }}>
                    <span>{st.name}</span>
                    <span style={{ color: '#64748b' }}>{st.count} ({pct}%)</span>
                  </div>
                  <div style={{ height: '10px', width: '100%', backgroundColor: '#f1f5f9', borderRadius: '5px', overflow: 'hidden' }}>
                    <div style={{
                      height: '100%',
                      width: `${pct}%`,
                      backgroundColor: st.color,
                      borderRadius: '5px',
                      transition: 'width 0.5s ease'
                    }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. Complaints by Priority Breakdown */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f172a', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <ShieldAlert size={18} style={{ color: '#dc2626' }} />
            Urgency Priority Distribution
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            {priorities.map(p => (
              <div key={p.name} style={{
                padding: '1.25rem',
                borderRadius: '12px',
                backgroundColor: p.bg,
                border: `1px solid ${p.color}30`
              }}>
                <span style={{ fontSize: '0.775rem', fontWeight: 700, color: p.color, textTransform: 'uppercase' }}>
                  {p.name} Priority
                </span>
                <div style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0f172a', marginTop: '0.2rem' }}>
                  {p.count}
                </div>
                <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
                  {Math.round((p.count / totalComplaints) * 100)}% of total volume
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Category Breakdown Progress */}
      <div className="card" style={{ padding: '1.75rem' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0f172a', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <TrendingUp size={18} style={{ color: '#2563eb' }} />
          Service Area & Category Breakdown
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
          {categoryData.map(cat => {
            const pct = Math.round((cat.count / totalComplaints) * 100);
            return (
              <div key={cat.category} style={{
                padding: '1rem',
                backgroundColor: '#f8fafc',
                borderRadius: '12px',
                border: '1px solid #f1f5f9'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0f172a' }}>{cat.category}</span>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#2563eb', backgroundColor: '#eff6ff', padding: '2px 8px', borderRadius: '9999px' }}>
                    {cat.count} ticket(s)
                  </span>
                </div>
                <div style={{ height: '6px', width: '100%', backgroundColor: '#e2e8f0', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${pct}%`, backgroundColor: '#2563eb', borderRadius: '3px' }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
