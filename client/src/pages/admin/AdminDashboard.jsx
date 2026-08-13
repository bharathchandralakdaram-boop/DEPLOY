import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ListFilter, Clock, AlertCircle, CheckCircle2, ShieldAlert, TrendingUp, ArrowRight, Eye } from 'lucide-react';
import { useComplaints } from '../../context/ComplaintContext';
import { DashboardCard } from '../../components/DashboardCard';
import { StatusBadge, PriorityBadge } from '../../components/Badges';
import { LoadingSpinner } from '../../components/Feedback';

export const AdminDashboard = () => {
  const { complaints, stats, loading } = useComplaints();
  const navigate = useNavigate();

  if (loading) return <LoadingSpinner message="Fetching campus operations stats..." />;

  const criticalComplaints = complaints.filter(c => c.priority === 'Critical' && c.status !== 'Resolved');
  const recentComplaints = [...complaints].slice(0, 5);

  // Calculate distribution by category
  const categories = ['Wi-Fi', 'Classroom', 'Hostel', 'Laboratory', 'Maintenance', 'Cleanliness', 'Electricity', 'Equipment'];
  const categoryCounts = categories.map(cat => ({
    name: cat,
    count: complaints.filter(c => c.category === cat).length
  }));

  const maxCategoryCount = Math.max(...categoryCounts.map(c => c.count), 1);

  return (
    <div className="page-wrapper animate-fade-in">
      
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Admin Dashboard</h1>
          <p className="page-subtitle">
            Overview of campus facility operations, ticket resolution rates, and critical issues.
          </p>
        </div>

        <button onClick={() => navigate('/admin/complaints')} className="btn btn-primary">
          <ListFilter size={18} />
          <span>Manage All Complaints</span>
        </button>
      </div>

      {/* 5 Stats Cards */}
      <div className="grid-stats" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
        <DashboardCard
          title="Total Complaints"
          value={stats.total}
          icon={ListFilter}
          color="#2563eb"
          bg="#eff6ff"
          description="All filed tickets"
        />
        <DashboardCard
          title="Pending Review"
          value={stats.pending}
          icon={Clock}
          color="#d97706"
          bg="#fef3c7"
          description="Awaiting assignment"
        />
        <DashboardCard
          title="In Progress"
          value={stats.inProgress}
          icon={AlertCircle}
          color="#7c3aed"
          bg="#f3e8ff"
          description="Technician working"
        />
        <DashboardCard
          title="Resolved"
          value={stats.resolved}
          icon={CheckCircle2}
          color="#16a34a"
          bg="#dcfce7"
          description="Completed tickets"
        />
        <DashboardCard
          title="Critical Issues"
          value={stats.critical}
          icon={ShieldAlert}
          color="#dc2626"
          bg="#fee2e2"
          description="High urgency action needed"
        />
      </div>

      {/* Critical Alert Bar if critical tickets exist */}
      {criticalComplaints.length > 0 && (
        <div style={{
          backgroundColor: '#fef2f2',
          border: '1px solid #fecaca',
          borderRadius: '16px',
          padding: '1.25rem 1.5rem',
          marginBottom: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#fee2e2', color: '#dc2626', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ShieldAlert size={22} />
            </div>
            <div>
              <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#991b1b' }}>
                Attention: {criticalComplaints.length} Unresolved Critical Issue(s)
              </h4>
              <p style={{ fontSize: '0.85rem', color: '#7f1d1d' }}>
                Top priority: {criticalComplaints[0].title} ({criticalComplaints[0].location || criticalComplaints[0].building})
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate(`/admin/complaints/${criticalComplaints[0].id}`)}
            className="btn btn-sm btn-danger"
          >
            Inspect Critical Ticket
          </button>
        </div>
      )}

      {/* Analytics Charts & Category Overview Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        
        {/* Category Breakdown Bar Chart */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f172a', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <TrendingUp size={18} style={{ color: '#2563eb' }} />
            Complaints by Category
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {categoryCounts.map((item) => {
              const percentage = Math.round((item.count / maxCategoryCount) * 100);
              return (
                <div key={item.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.825rem', fontWeight: 600, color: '#334155', marginBottom: '0.25rem' }}>
                    <span>{item.name}</span>
                    <span style={{ color: '#64748b' }}>{item.count} ticket(s)</span>
                  </div>
                  <div style={{ height: '8px', width: '100%', backgroundColor: '#f1f5f9', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{
                      height: '100%',
                      width: `${percentage}%`,
                      backgroundColor: '#2563eb',
                      borderRadius: '4px',
                      transition: 'width 0.5s ease'
                    }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Status Distribution Visual Doughnut Chart */}
        <div className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f172a', marginBottom: '1.25rem' }}>
              Resolution Rate & Status Overview
            </h3>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '1rem 0', position: 'relative' }}>
              {/* SVG Ring Donut Chart */}
              <svg width="180" height="180" viewBox="0 0 36 36">
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="3.5"
                />
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#22c55e"
                  strokeWidth="3.5"
                  strokeDasharray={`${stats.resolutionRate}, 100`}
                />
              </svg>
              <div style={{ position: 'absolute', textAlign: 'center' }}>
                <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0f172a' }}>
                  {stats.resolutionRate}%
                </div>
                <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>Resolved</div>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', borderTop: '1px solid #f1f5f9', paddingTop: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: '#475569' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#22c55e' }} />
              <span>Resolved ({stats.resolved})</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: '#475569' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#9333ea' }} />
              <span>In Progress ({stats.inProgress})</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: '#475569' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#d97706' }} />
              <span>Pending ({stats.pending})</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: '#475569' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#3b82f6' }} />
              <span>Total ({stats.total})</span>
            </div>
          </div>

        </div>

      </div>

      {/* Recent Activity Table */}
      <div className="card" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0f172a' }}>Recent Complaints Received</h3>
          <button onClick={() => navigate('/admin/complaints')} className="btn btn-secondary btn-sm">
            <span>View All ({stats.total})</span>
            <ArrowRight size={14} />
          </button>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #e2e8f0', color: '#64748b', fontSize: '0.75rem', textTransform: 'uppercase' }}>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'left' }}>Ticket ID</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'left' }}>Title</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'left' }}>Building</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'left' }}>Priority</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'left' }}>Status</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {recentComplaints.map(item => (
                <tr key={item.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '0.85rem 1rem', fontFamily: 'monospace', fontWeight: 700, color: '#2563eb' }}>{item.id}</td>
                  <td style={{ padding: '0.85rem 1rem', fontWeight: 600, color: '#0f172a' }}>{item.title}</td>
                  <td style={{ padding: '0.85rem 1rem', color: '#64748b' }}>{item.location || item.building} ({item.roomNumber})</td>
                  <td style={{ padding: '0.85rem 1rem' }}><PriorityBadge priority={item.priority} /></td>
                  <td style={{ padding: '0.85rem 1rem' }}><StatusBadge status={item.status} /></td>
                  <td style={{ padding: '0.85rem 1rem', textAlign: 'right' }}>
                    <button
                      onClick={() => navigate(`/admin/complaints/${item.id}`)}
                      className="btn btn-secondary btn-sm"
                    >
                      <Eye size={14} />
                      <span>Process</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
