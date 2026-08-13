import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, Trash2, MapPin, Calendar } from 'lucide-react';
import { StatusBadge, PriorityBadge, CategoryBadge } from './Badges';

export const ComplaintTable = ({ complaints, isAdmin = false, onDelete }) => {
  const navigate = useNavigate();

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  if (!complaints || complaints.length === 0) return null;

  return (
    <div className="card" style={{ overflow: 'hidden' }}>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', color: '#64748b', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              <th style={{ padding: '0.9rem 1.25rem', fontWeight: 700 }}>ID</th>
              <th style={{ padding: '0.9rem 1.25rem', fontWeight: 700 }}>Title</th>
              <th style={{ padding: '0.9rem 1rem', fontWeight: 700 }}>Category</th>
              <th style={{ padding: '0.9rem 1rem', fontWeight: 700 }}>Priority</th>
              <th style={{ padding: '0.9rem 1.25rem', fontWeight: 700 }}>Location</th>
              {isAdmin && <th style={{ padding: '0.9rem 1.25rem', fontWeight: 700 }}>Student</th>}
              <th style={{ padding: '0.9rem 1rem', fontWeight: 700 }}>Date</th>
              <th style={{ padding: '0.9rem 1rem', fontWeight: 700 }}>Status</th>
              <th style={{ padding: '0.9rem 1.25rem', fontWeight: 700, textAlign: 'right' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {complaints.map((item, index) => {
              const detailsPath = isAdmin ? `/admin/complaints/${item.id}` : `/student/complaints/${item.id}`;
              return (
                <tr key={item.id} style={{
                  borderBottom: index === complaints.length - 1 ? 'none' : '1px solid #f1f5f9',
                  transition: 'background-color 0.15s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <td style={{ padding: '1rem 1.25rem', fontWeight: 700, fontFamily: 'monospace', color: '#2563eb' }}>
                    {item.id}
                  </td>
                  <td style={{ padding: '1rem 1.25rem', fontWeight: 600, color: '#0f172a', maxWidth: '280px' }}>
                    <div style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {item.title}
                    </div>
                  </td>
                  <td style={{ padding: '1rem 1rem' }}>
                    <CategoryBadge category={item.category} />
                  </td>
                  <td style={{ padding: '1rem 1rem' }}>
                    <PriorityBadge priority={item.priority} />
                  </td>
                  <td style={{ padding: '1rem 1.25rem', color: '#475569' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <MapPin size={13} style={{ color: '#64748b' }} />
                      <span>{item.location || item.building} ({item.roomNumber})</span>
                    </div>
                  </td>
                  {isAdmin && (
                    <td style={{ padding: '1rem 1.25rem', color: '#334155', fontWeight: 500 }}>
                      {item.studentName || item.submittedBy}
                    </td>
                  )}
                  <td style={{ padding: '1rem 1rem', color: '#64748b', whiteSpace: 'nowrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <Calendar size={13} />
                      <span>{formatDate(item.createdAt)}</span>
                    </div>
                  </td>
                  <td style={{ padding: '1rem 1rem' }}>
                    <StatusBadge status={item.status} />
                  </td>
                  <td style={{ padding: '1rem 1.25rem', textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: '0.4rem', justifyContent: 'flex-end' }}>
                      <button
                        onClick={() => navigate(detailsPath)}
                        className="btn btn-secondary btn-sm"
                        title="View Details"
                      >
                        <Eye size={14} />
                        <span>View</span>
                      </button>
                      {isAdmin && onDelete && (
                        <button
                          onClick={() => onDelete(item.id)}
                          className="btn btn-sm"
                          style={{ backgroundColor: '#fef2f2', color: '#ef4444', border: '1px solid #fecaca' }}
                          title="Delete Complaint"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
