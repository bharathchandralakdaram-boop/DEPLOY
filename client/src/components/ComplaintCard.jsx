import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Calendar, ArrowRight, Eye, Trash2 } from 'lucide-react';
import { StatusBadge, PriorityBadge, CategoryBadge } from './Badges';

export const ComplaintCard = ({ complaint, isAdmin = false, onDelete }) => {
  const navigate = useNavigate();

  const detailsPath = isAdmin ? `/admin/complaints/${complaint.id}` : `/student/complaints/${complaint.id}`;

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="card card-interactive" style={{
      padding: '1.25rem',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      position: 'relative'
    }}>
      <div>
        {/* Top bar with ID, Status & Priority */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <span style={{ fontSize: '0.775rem', fontFamily: 'monospace', fontWeight: 700, color: '#64748b', backgroundColor: '#f1f5f9', padding: '2px 6px', borderRadius: '4px' }}>
            {complaint.id}
          </span>
          <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
            <PriorityBadge priority={complaint.priority} />
            <StatusBadge status={complaint.status} />
          </div>
        </div>

        {/* Title */}
        <h4 style={{
          fontSize: '1.05rem',
          fontWeight: 700,
          color: '#0f172a',
          marginBottom: '0.5rem',
          lineHeight: 1.3
        }}>
          {complaint.title}
        </h4>

        {/* Category Badge */}
        <div style={{ marginBottom: '0.75rem' }}>
          <CategoryBadge category={complaint.category} />
        </div>

        {/* Description snippet */}
        <p style={{
          fontSize: '0.85rem',
          color: '#475569',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          marginBottom: '1rem',
          lineHeight: 1.45
        }}>
          {complaint.description}
        </p>
      </div>

      {/* Footer Info & Action */}
      <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '0.75rem', marginTop: '0.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', color: '#64748b', marginBottom: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <MapPin size={14} style={{ color: '#2563eb' }} />
            <span style={{ fontWeight: 600 }}>{complaint.location || complaint.building}</span> ({complaint.roomNumber})
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <Calendar size={13} />
            <span>{formatDate(complaint.createdAt)}</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            onClick={() => navigate(detailsPath)}
            className="btn btn-secondary btn-sm"
            style={{ width: '100%', justifyContent: 'center' }}
          >
            <Eye size={14} />
            <span>View Details</span>
            <ArrowRight size={14} />
          </button>
          {isAdmin && onDelete && (
            <button
              onClick={() => onDelete(complaint.id)}
              className="btn btn-sm"
              style={{ backgroundColor: '#fef2f2', color: '#ef4444', border: '1px solid #fecaca' }}
              title="Delete Complaint"
            >
              <Trash2 size={14} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
