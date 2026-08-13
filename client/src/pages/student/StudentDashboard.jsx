import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusCircle, Clock, AlertCircle, CheckCircle2, ListFilter, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useComplaints } from '../../context/ComplaintContext';
import { DashboardCard } from '../../components/DashboardCard';
import { ComplaintCard } from '../../components/ComplaintCard';
import { LoadingSpinner, EmptyState } from '../../components/Feedback';

export const StudentDashboard = () => {
  const { user } = useAuth();
  const { complaints, stats, loading } = useComplaints();
  const navigate = useNavigate();

  // Filter complaints for current student
  const studentComplaints = complaints.filter(
    c => c.studentEmail === user?.email || c.studentEmail === 'student@campusfix.com' || c.submittedBy === user?.email
  );

  const studentTotal = studentComplaints.length;
  const studentPending = studentComplaints.filter(c => c.status === 'Pending' || c.status === 'Submitted').length;
  const studentInProgress = studentComplaints.filter(c => c.status === 'In Progress').length;
  const studentResolved = studentComplaints.filter(c => c.status === 'Resolved').length;

  const recentComplaints = [...studentComplaints].slice(0, 3);

  if (loading) return <LoadingSpinner message="Fetching dashboard operational metrics..." />;

  return (
    <div className="page-wrapper animate-fade-in">
      
      {/* Welcome Banner Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Welcome back, {user?.name || 'Student'}! 👋</h1>
          <p className="page-subtitle">
            Here is a overview of your reported campus maintenance & service requests.
          </p>
        </div>

        <button
          onClick={() => navigate('/student/submit')}
          className="btn btn-primary btn-lg"
        >
          <PlusCircle size={20} />
          <span>Report New Issue</span>
        </button>
      </div>

      {/* Metrics Cards */}
      <div className="grid-stats">
        <DashboardCard
          title="Total Complaints"
          value={studentTotal}
          icon={ListFilter}
          color="#2563eb"
          bg="#eff6ff"
          description="All tickets filed by you"
        />
        <DashboardCard
          title="Pending Issues"
          value={studentPending}
          icon={Clock}
          color="#d97706"
          bg="#fef3c7"
          description="Awaiting maintenance acknowledgment"
        />
        <DashboardCard
          title="In Progress"
          value={studentInProgress}
          icon={AlertCircle}
          color="#7c3aed"
          bg="#f3e8ff"
          description="Technician actively working"
        />
        <DashboardCard
          title="Resolved"
          value={studentResolved}
          icon={CheckCircle2}
          color="#16a34a"
          bg="#dcfce7"
          description="Completed & verified issues"
        />
      </div>

      {/* Recent Activity Section */}
      <div style={{ marginTop: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>Recent Complaints</h2>
            <p style={{ fontSize: '0.85rem', color: '#64748b' }}>Latest complaint updates and statuses</p>
          </div>

          {studentComplaints.length > 0 && (
            <button
              onClick={() => navigate('/student/complaints')}
              className="btn btn-secondary btn-sm"
            >
              <span>View All ({studentTotal})</span>
              <ArrowRight size={14} />
            </button>
          )}
        </div>

        {recentComplaints.length === 0 ? (
          <EmptyState
            title="No complaints reported yet"
            description="Have a problem with Wi-Fi, lab equipment, or classroom facilities? Report your first issue to get started."
            action={
              <button onClick={() => navigate('/student/submit')} className="btn btn-primary">
                <PlusCircle size={16} />
                <span>Report New Issue</span>
              </button>
            }
          />
        ) : (
          <div className="grid-cards">
            {recentComplaints.map(complaint => (
              <ComplaintCard key={complaint.id} complaint={complaint} isAdmin={false} />
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
