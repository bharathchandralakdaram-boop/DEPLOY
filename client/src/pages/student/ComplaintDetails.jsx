import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, User, Building, Image as ImageIcon } from 'lucide-react';
import { api } from '../../api/api';
import { StatusBadge, PriorityBadge, CategoryBadge } from '../../components/Badges';
import { ComplaintTimeline } from '../../components/ComplaintTimeline';
import { LoadingSpinner, EmptyState } from '../../components/Feedback';

export const ComplaintDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadDetails() {
      setLoading(true);
      try {
        const data = await api.getComplaintById(id);
        setComplaint(data);
      } catch (err) {
        setError(err.message || 'Complaint not found');
      } finally {
        setLoading(false);
      }
    }
    loadDetails();
  }, [id]);

  if (loading) return <LoadingSpinner message="Fetching complaint timeline and details..." />;

  if (error || !complaint) {
    return (
      <div className="page-wrapper">
        <EmptyState
          title="Complaint Details Not Found"
          description={`Could not retrieve record for Ticket ID: ${id}`}
          action={
            <button onClick={() => navigate('/student/complaints')} className="btn btn-primary">
              <ArrowLeft size={16} />
              <span>Back to My Complaints</span>
            </button>
          }
        />
      </div>
    );
  }

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="page-wrapper animate-fade-in">
      
      {/* Back Button Header */}
      <div style={{ marginBottom: '1.5rem' }}>
        <button
          onClick={() => navigate(-1)}
          className="btn btn-secondary btn-sm"
          style={{ marginBottom: '1rem' }}
        >
          <ArrowLeft size={16} />
          <span>Back</span>
        </button>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.4rem' }}>
              <span style={{ fontSize: '0.85rem', fontFamily: 'monospace', fontWeight: 700, backgroundColor: '#eff6ff', color: '#2563eb', padding: '2px 8px', borderRadius: '6px' }}>
                {complaint.id}
              </span>
              <CategoryBadge category={complaint.category} />
              <PriorityBadge priority={complaint.priority} />
            </div>
            <h1 className="page-title">{complaint.title}</h1>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#64748b' }}>Current Status:</span>
            <StatusBadge status={complaint.status} />
          </div>
        </div>
      </div>

      {/* Main Grid: Details Left, Timeline Right */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.75rem', alignItems: 'start' }}>
        
        {/* Left Column: Complaint Details Card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div className="card" style={{ padding: '1.75rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0f172a', marginBottom: '1rem', borderBottom: '1px solid #f1f5f9', pb: '0.5rem' }}>
              Issue Description & Location
            </h3>

            <p style={{ fontSize: '0.95rem', color: '#334155', lineHeight: 1.6, marginBottom: '1.5rem', whiteSpace: 'pre-wrap' }}>
              {complaint.description}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', backgroundColor: '#f8fafc', padding: '1.25rem', borderRadius: '12px', border: '1px solid #f1f5f9' }}>
              <div>
                <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>Building</span>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0f172a', marginTop: '0.15rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Building size={14} style={{ color: '#2563eb' }} />
                  {complaint.location || complaint.building}
                </div>
              </div>

              <div>
                <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>Room / Floor</span>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0f172a', marginTop: '0.15rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <MapPin size={14} style={{ color: '#2563eb' }} />
                  {complaint.roomNumber}
                </div>
              </div>

              <div>
                <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>Submitted By</span>
                <div style={{ fontSize: '0.875rem', fontWeight: 600, color: '#334155', marginTop: '0.15rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <User size={14} />
                  {complaint.studentName || complaint.submittedBy}
                </div>
              </div>

              <div>
                <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>Date Submitted</span>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#334155', marginTop: '0.15rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Calendar size={14} />
                  {formatDate(complaint.createdAt)}
                </div>
              </div>
            </div>
          </div>

          {/* Evidence Image Card if present */}
          {complaint.evidenceImage && (
            <div className="card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <ImageIcon size={16} style={{ color: '#2563eb' }} />
                Attached Photo Evidence
              </h3>
              <div style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid #e2e8f0', maxHeight: '380px' }}>
                <img
                  src={complaint.evidenceImage}
                  alt="Evidence"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            </div>
          )}

        </div>

        {/* Right Column: Visual Timeline & Activity Log */}
        <div>
          <ComplaintTimeline currentStatus={complaint.status} timeline={complaint.updates || complaint.timeline || []} />
        </div>

      </div>

    </div>
  );
};
